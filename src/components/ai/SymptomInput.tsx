import React, { useState, useRef, useEffect } from "react";
import { Mic, Send, Image as ImageIcon, X, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { VoiceInputButton } from "./VoiceInputButton";
import { useAccessibility } from "@/src/hooks/use-accessibility";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { CameraUploadCard } from "@/src/components/mobile/CameraUploadCard";
import { haptics } from "@/src/lib/haptics";

interface SymptomInputProps {
  onSendMessage: (message: string, image?: string) => void;
  isLoading: boolean;
  placeholder?: string;
}

export function SymptomInput({ onSendMessage, isLoading, placeholder }: SymptomInputProps) {
  const [message, setMessage] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { voiceEnabled } = useAccessibility();
  const { t } = useTranslation();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCapture = (dataUrl: string) => {
    setImage(dataUrl);
    setIsCameraOpen(false);
  };

  const handleSend = () => {
    if ((message.trim() || image) && !isLoading) {
      haptics.light();
      onSendMessage(message, image || undefined);
      setMessage("");
      setImage(null);
    }
  };

  return (
    <div className="relative w-full space-y-4">
      <AnimatePresence>
        {image && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex items-center gap-4 p-3 rounded-2xl bg-teal-50 border border-teal-100 w-fit shadow-sm"
          >
            <div className="relative h-20 w-20 rounded-xl overflow-hidden shadow-md">
              <img src={image} alt="Preview" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-black text-teal-600 uppercase tracking-widest">Image Attached</span>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-3 rounded-lg text-red-500 hover:text-red-600 hover:bg-red-50 font-bold text-xs"
                onClick={() => setImage(null)}
              >
                <X className="h-3 w-3 mr-1" /> Remove
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative group">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder={placeholder || t("chat.input_placeholder")}
          className="min-h-[120px] pr-28 pb-14 py-4 resize-none rounded-3xl shadow-xl shadow-teal-900/5 focus-visible:ring-teal-500 transition-all duration-300 border-gray-100 bg-white/50 backdrop-blur-sm"
        />
        
        <div className="absolute right-4 bottom-4 flex items-center gap-2">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImageUpload}
          />
          
          <Dialog open={isCameraOpen} onOpenChange={setIsCameraOpen}>
            <DialogTrigger 
              render={
                <button
                  type="button"
                  className="inline-flex items-center justify-center text-gray-400 hover:text-teal-600 transition-colors rounded-xl h-11 w-11 hover:bg-gray-100"
                  title="Use Camera"
                >
                  <Camera className="h-5 w-5" />
                </button>
              }
            />
            <DialogContent className="max-w-md p-0 overflow-hidden bg-transparent border-none">
              <CameraUploadCard 
                onCapture={handleCapture}
                title="Health Capture"
                description="Scan labels, prescriptions, or symptoms."
              />
            </DialogContent>
          </Dialog>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => fileInputRef.current?.click()}
            className="text-gray-400 hover:text-teal-600 transition-colors rounded-xl h-11 w-11"
            title="Upload Photo"
          >
            <ImageIcon className="h-5 w-5" />
          </Button>

          {voiceEnabled && (
            <VoiceInputButton 
              onTranscript={(text) => setMessage(prev => prev ? `${prev} ${text}` : text)} 
            />
          )}

          <Button
            onClick={handleSend}
            disabled={(!message.trim() && !image) || isLoading}
            className="rounded-2xl h-11 px-5 shadow-lg bg-teal-600 hover:bg-teal-700 text-white transition-all active:scale-95"
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              </motion.div>
            ) : (
              <Send className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

