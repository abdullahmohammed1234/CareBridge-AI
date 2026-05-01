import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAccessibility } from '@/src/hooks/use-accessibility';
import { toast } from 'sonner';
import { haptics } from '@/src/lib/haptics';

interface VoiceInputButtonProps {
  onTranscript: (text: string) => void;
  className?: string;
}

export function VoiceInputButton({ onTranscript, className }: VoiceInputButtonProps) {
  const [isListening, setIsListening] = useState(false);
  const { i18n } = useTranslation();
  const { voiceEnabled } = useAccessibility();

  if (!voiceEnabled) return null;

  const toggleListening = () => {
    haptics.light();
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      toast.error("Speech recognition not supported in this browser.");
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = i18n.language;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        onTranscript(transcript);
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
        toast.error("Speech recognition failed. Please try again.");
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (error) {
      console.error('Speech recognition exception', error);
      setIsListening(false);
      toast.error("Could not start speech recognition.");
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggleListening}
      className={`rounded-full transition-all ${
        isListening 
          ? 'bg-red-50 text-red-600 animate-pulse ring-2 ring-red-200' 
          : 'hover:bg-teal-50 hover:text-teal-600'
      } ${className}`}
    >
      {isListening ? <MicOff size={18} /> : <Mic size={18} />}
    </Button>
  );
}
