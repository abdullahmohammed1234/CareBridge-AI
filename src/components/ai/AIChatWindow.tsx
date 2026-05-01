import React, { useState, useRef, useEffect, useCallback } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Bot, 
  User, 
  Trash2, 
  MessageSquareOff, 
  History,
  Languages,
  WifiOff,
  Ambulance
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SymptomInput } from "./SymptomInput";
import { HealthResponseCard, HealthAssessment } from "./HealthResponseCard";
import { TypingIndicator } from "./TypingIndicator";
import { motion, AnimatePresence } from "motion/react";
import { db, AIConversation, AIMessage } from "@/src/lib/db";
import { useLiveQuery } from "dexie-react-hooks";
import { nanoid } from "nanoid";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { getHealthGuidanceStream } from "@/src/lib/gemini";
import { useConnectivity } from "@/src/hooks/use-connectivity";
import { syncEngine } from "@/src/lib/sync-engine";
import { useAccessibility } from "@/src/hooks/use-accessibility";
import { VoicePlaybackButton } from "./VoicePlaybackButton";

interface ChatMessage extends AIMessage {}

interface AIChatWindowProps {
  initialConversationId?: string | null;
}

export function AIChatWindow({ initialConversationId }: AIChatWindowProps) {
  const { t, i18n } = useTranslation();
  const { simplifiedMode, voiceEnabled } = useAccessibility();
  const [activeConversationId, setActiveConversationId] = useState<string | null>(initialConversationId || null);
  const [isLoading, setIsLoading] = useState(false);
  const { isOnline } = useConnectivity();
  
  const messages = useLiveQuery(
    () => activeConversationId ? db.messages.where("conversationId").equals(activeConversationId).sortBy("timestamp") : [],
    [activeConversationId]
  );

  const scrollRef = useRef<HTMLDivElement>(null);

  const prevLoading = useRef(false);

  useEffect(() => {
    // Scroll handling
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-slot="scroll-area-viewport"]');
      if (!scrollContainer) return;

      // Case 1: User just sent a message or is waiting (isLoading is true or just became true)
      if (isLoading) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      } 
      // Case 2: AI just finished responding (isLoading flipped from true to false)
      else if (prevLoading.current && !isLoading && messages && messages.length > 0) {
        const lastMsg = messages[messages.length - 1];
        if (lastMsg.role === 'ai') {
          const lastMsgElement = scrollRef.current.querySelector(`[data-message-id="${lastMsg.id}"]`);
          if (lastMsgElement) {
            lastMsgElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else {
          scrollContainer.scrollTop = scrollContainer.scrollHeight;
        }
      }

      prevLoading.current = isLoading;
    }
  }, [messages, isLoading]);

  const startNewConversation = useCallback(async () => {
    const id = nanoid();
    const newConv: AIConversation = {
      id,
      title: "New Assessment",
      createdAt: Date.now(),
      lastUpdatedAt: Date.now(),
      language: i18n.language
    };
    await db.conversations.add(newConv);
    setActiveConversationId(id);
    return id;
  }, [i18n.language]);

  const handleSendMessage = async (text: string, imageData?: string) => {
    try {
      let convId = activeConversationId;
      if (!convId) {
        convId = await startNewConversation();
      }

      const userMessage: AIMessage = {
        id: nanoid(),
        conversationId: convId,
        role: 'user',
        content: text,
        timestamp: Date.now(),
        type: imageData ? 'image' : 'text',
        metadata: imageData ? { image: imageData } : null
      };

      // Save locally immediately
      await db.messages.add(userMessage);
      await db.conversations.update(convId, { lastUpdatedAt: Date.now() });

      if (!isOnline) {
        toast.info("Offline: Message saved locally and will sync when online.", {
          icon: <WifiOff className="h-4 w-4" />
        });
        await syncEngine.enqueue('message', { conversationId: convId, text });
        return;
      }

      setIsLoading(true);
      
      // Instant Emergency Check (Client side)
      const emergencyKeywords = ["chest pain", "breathing difficulty", "stroke", "unconscious", "heavy bleeding", "heart attack"];
      const isInstantEmergency = emergencyKeywords.some(key => text.toLowerCase().includes(key));
      
      if (isInstantEmergency) {
        toast.warning("EMERGENCY DETECTED", {
          description: "Your symptoms may require immediate medical attention. Please call emergency services.",
          duration: 10000,
        });
      }

      // Capture history BEFORE we add the new message to avoid duplication in gemini.ts
      const history = (messages || [])
        .filter(m => m.id !== userMessage.id) // Exclude current message
        .map(m => ({
          role: m.role,
          content: m.content
        }));

      // await db.messages.add(userMessage); // Already added above
      await db.conversations.update(convId, { lastUpdatedAt: Date.now() });

      let fullText = "";
      const stream = getHealthGuidanceStream(
        text,
        history,
        imageData ? { data: imageData, mimeType: "image/png" } : undefined,
        i18n.language === 'ar' ? 'Arabic' : 
        i18n.language === 'es' ? 'Spanish' :
        i18n.language === 'fr' ? 'French' :
        i18n.language === 'hi' ? 'Hindi' : 'English',
        simplifiedMode
      );

      for await (const chunk of stream) {
        fullText += chunk;
      }

      // Try to parse JSON from full content
      let parsedMetadata = null;
      try {
        const jsonMatch = fullText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedMetadata = JSON.parse(jsonMatch[0]);
        }
      } catch (e) {
        console.warn("Could not parse AI JSON response", e);
      }

      await db.messages.add({
        id: nanoid(),
        conversationId: convId,
        role: 'ai',
        content: parsedMetadata?.explanation 
          ? `${parsedMetadata.explanation}${parsedMetadata.followUp?.question ? `\n\nFollow-up: ${parsedMetadata.followUp.question}` : ''}`
          : fullText,
        timestamp: Date.now(),
        type: 'analysis',
        metadata: parsedMetadata
      });

      // Update conversation title based on initial symptom
      if (messages?.length === 0) {
        const title = text.slice(0, 30) + (text.length > 30 ? "..." : "");
        await db.conversations.update(convId, { title });
      }

    } catch (error) {
      console.error("Chat Error:", error);
      const message = error instanceof Error ? error.message : "AI Communication Error";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const latestAssessment = messages?.filter(m => m.type === 'analysis' && m.metadata).sort((a, b) => b.timestamp - a.timestamp)[0]?.metadata as HealthAssessment | undefined;
  const isEmergency = latestAssessment?.urgencyLevel === 'Emergency';

  const clearChat = async () => {
    if (activeConversationId) {
      try {
        await db.messages.where("conversationId").equals(activeConversationId).delete();
        await db.conversations.delete(activeConversationId);
        setActiveConversationId(null);
        toast.success("Conversation deleted");
      } catch (err) {
        console.error("Failed to delete conversation:", err);
        toast.error("Failed to delete conversation");
      }
    }
  };

  const isRTL = i18n.language === 'ar';

  return (
    <div className={cn(
      "flex flex-col h-full bg-background border rounded-2xl overflow-hidden shadow-2xl transition-all duration-500",
      isRTL && "dir-rtl"
    )}>
      {/* Header */}
      <header className="px-6 py-4 border-b bg-card/50 backdrop-blur-md flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
            <Bot className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight">CareBridge Assistant</h2>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] text-muted-foreground uppercase font-semibold">Gemini 2.0 Flash</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {activeConversationId && (
            <Button variant="ghost" size="icon" onClick={clearChat} className="hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
          <Badge variant={!isOnline ? "destructive" : "secondary"} className="text-[10px] uppercase">
            {!isOnline ? <WifiOff className="h-3 w-3 mr-1" /> : <div className="h-2 w-2 rounded-full bg-green-500 mr-1" />}
            {!isOnline ? "Offline" : "Live"}
          </Badge>
        </div>
      </header>

      <AnimatePresence>
        {isEmergency && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-destructive text-destructive-foreground px-6 py-3 flex items-center justify-between border-b shadow-lg z-20"
          >
            <div className="flex items-center gap-3">
              <Ambulance className="h-5 w-5 animate-bounce" />
              <div className="space-y-0.5">
                <p className="text-xs font-black uppercase tracking-widest">{t('emergency_detected', 'Emergency Detected')}</p>
                <p className="text-[10px] font-medium opacity-80">{t('emergency_advice', 'Please contact your local emergency services (e.g. 911) immediately.')}</p>
              </div>
            </div>
            <Button size="sm" variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 h-8 text-[10px] uppercase font-bold" asChild>
              <a href="tel:911">Call Emergency</a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <ScrollArea ref={scrollRef} className="flex-1 min-h-0 p-6 relative">
        <AnimatePresence initial={false}>
          {!activeConversationId && !messages?.length && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-6 pt-20"
            >
              <div className="h-20 w-20 rounded-3xl bg-primary/5 flex items-center justify-center border border-primary/10 shadow-inner">
                <Bot className="h-10 w-10 text-primary opacity-50" />
              </div>
              <div className="max-w-sm space-y-2">
                <h3 className="text-xl font-bold">How can I help you today?</h3>
                <p className="text-sm text-muted-foreground">
                  Describe your symptoms, upload a photo of your medication, or ask a health question.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 max-w-md">
                {["Severe headache", "Persistent cough", "Rash on arm", "Chest discomfort"].map((s) => (
                  <Button 
                    key={s} 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleSendMessage(s)}
                    className="rounded-full bg-card hover:bg-primary/5 hover:border-primary/50"
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </motion.div>
          )}

          {messages?.map((msg, i) => (
            <motion.div
              key={msg.id}
              data-message-id={msg.id}
              initial={{ opacity: 0, y: 10, x: msg.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              className={cn(
                "flex mb-8",
                msg.role === 'user' ? (isRTL ? "justify-start" : "justify-end") : (isRTL ? "justify-end" : "justify-start")
              )}
            >
              <div className={cn(
                "flex max-w-[95%] sm:max-w-[85%] gap-3",
                msg.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}>
                <div className={cn(
                  "h-8 w-8 rounded-full flex items-center justify-center shrink-0 border",
                  msg.role === 'user' ? "bg-primary text-primary-foreground" : "bg-card text-primary border-primary/20"
                )}>
                  {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                
                <div className="space-y-2">
                  {msg.type === 'image' && msg.metadata?.image && (
                    <div className="rounded-xl overflow-hidden border shadow-sm mb-2 max-w-sm">
                      <img src={msg.metadata.image} alt="Symptom" className="w-full h-auto" />
                    </div>
                  )}
                  
                  {msg.type === 'analysis' && msg.metadata ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <HealthResponseCard assessment={msg.metadata as HealthAssessment} />
                        <VoicePlaybackButton text={msg.content} className="self-start mt-4" />
                      </div>
                      {msg.id === messages[messages.length - 1]?.id && 
                       (msg.metadata as HealthAssessment).followUp && (
                        <FollowUpQuestion 
                          followUp={(msg.metadata as HealthAssessment).followUp} 
                          onAnswer={(answer) => handleSendMessage(answer)}
                          disabled={isLoading}
                        />
                      )}
                    </div>
                  ) : (
                    <div className={cn(
                      "px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed relative group/msg",
                      msg.role === 'user' 
                        ? "bg-primary text-primary-foreground rounded-tr-none" 
                        : "bg-card border border-primary/5 rounded-tl-none"
                    )}>
                      {msg.content}
                      {msg.role === 'ai' && (
                        <div className="absolute top-1 right-1 opacity-0 group-hover/msg:opacity-100 transition-opacity">
                          <VoicePlaybackButton text={msg.content} size="sm" className="h-6 w-6" />
                        </div>
                      )}
                    </div>
                  )}
                  
                  <span className="text-[10px] text-muted-foreground px-1">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}

          {isLoading && (
            <div className={cn("flex mb-8", isRTL ? "justify-end" : "justify-start")}>
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-card text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
                <TypingIndicator />
              </div>
            </div>
          )}
        </AnimatePresence>
        <div className="h-10" /> {/* Spacer for bottom padding */}
      </ScrollArea>

      {/* Input Area */}
      <footer className="p-6 border-t bg-card/30 backdrop-blur-sm">
        <SymptomInput 
          onSendMessage={handleSendMessage} 
          isLoading={isLoading} 
          placeholder={t("chat.input_placeholder", "Describe your symptoms...")}
        />
        <div className="mt-4 flex items-center justify-center gap-6 text-[10px] text-muted-foreground uppercase tracking-widest font-semibold opacity-50">
          <div className="flex items-center gap-1.5">
            <Languages className="h-3 w-3" />
            {i18n.language}
          </div>
          <span>CareBridge AI Triage</span>
          <div className="flex items-center gap-1.5">
            <History className="h-3 w-3" />
            Local Sync
          </div>
        </div>
      </footer>
    </div>
  );
}

function FollowUpQuestion({ 
  followUp, 
  onAnswer, 
  disabled 
}: { 
  followUp: Required<HealthAssessment>['followUp'], 
  onAnswer: (answer: string) => void,
  disabled: boolean 
}) {
  if (!followUp) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-primary/5 border border-primary/20 rounded-2xl p-4 space-y-4 my-2"
    >
      <p className="text-sm font-semibold text-primary">{followUp.question}</p>
      
      <div className="flex flex-wrap gap-2">
        {followUp.type === 'buttons' && followUp.options?.map((opt) => (
          <Button
            key={opt}
            size="sm"
            variant="outline"
            className="rounded-full bg-white dark:bg-black"
            onClick={() => onAnswer(opt)}
            disabled={disabled}
          >
            {opt}
          </Button>
        ))}
        
        {followUp.type === 'text' && (
          <div className="text-xs text-muted-foreground italic">
            You can type your answer in the message box below.
          </div>
        )}
      </div>
    </motion.div>
  );
}
