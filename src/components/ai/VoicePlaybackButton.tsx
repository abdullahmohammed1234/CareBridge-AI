import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAccessibility } from '@/src/hooks/use-accessibility';

interface VoicePlaybackButtonProps {
  text: string;
  className?: string;
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export function VoicePlaybackButton({ text, className, size = 'icon' }: VoicePlaybackButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { i18n } = useTranslation();
  const { voiceEnabled } = useAccessibility();

  if (!voiceEnabled) return null;

  const speak = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = i18n.language;
    
    // Attempt to find a voice for the language
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(i18n.language));
    if (voice) utterance.voice = voice;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <Button
      variant="ghost"
      size={size}
      onClick={speak}
      className={`rounded-full hover:bg-teal-50 hover:text-teal-600 transition-colors ${className}`}
      title={isSpeaking ? "Stop speaking" : "Speak text"}
    >
      {isSpeaking ? <VolumeX size={18} /> : <Volume2 size={18} />}
    </Button>
  );
}
