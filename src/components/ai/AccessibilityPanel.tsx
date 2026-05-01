import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAccessibility } from '@/src/hooks/use-accessibility';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogTrigger 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Settings, 
  Type, 
  Contrast, 
  EyeOff, 
  Mic, 
  BookOpen, 
  Maximize2 
} from 'lucide-react';

export function AccessibilityPanel() {
  const { t } = useTranslation();
  const { 
    fontSize, setFontSize, 
    highContrast, setHighContrast, 
    reducedMotion, setReducedMotion, 
    simplifiedMode, setSimplifiedMode,
    voiceEnabled, setVoiceEnabled,
    readingMode, setReadingMode
  } = useAccessibility();

  return (
    <Dialog>
      <DialogTrigger
        render={
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 w-10 bg-gray-50 hover:bg-teal-50 text-gray-600 hover:text-teal-600 border border-gray-100 p-0">
            <Settings size={20} />
            <span className="sr-only">{t('accessibility_settings')}</span>
          </button>
        }
      />
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black tracking-tight">{t('accessibility_settings') || 'Accessibility Settings'}</DialogTitle>
          <DialogDescription>
            {t('customize_experience') || 'Customize your healthcare experience to meet your needs.'}
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          {/* Font Size */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Type className="text-gray-400" size={20} />
              <div className="space-y-0.5">
                <Label className="text-base font-bold">{t('font_size') || 'Text Size'}</Label>
                <p className="text-xs text-gray-500">{t('font_size_desc') || 'Adjust for readability'}</p>
              </div>
            </div>
            <Select value={fontSize} onValueChange={(val: any) => setFontSize(val)}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="small">{t('small') || 'Small'}</SelectItem>
                <SelectItem value="medium">{t('medium') || 'Medium'}</SelectItem>
                <SelectItem value="large">{t('large') || 'Large'}</SelectItem>
                <SelectItem value="extra-large">{t('extra_large') || 'Extra Large'}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* High Contrast */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Contrast className="text-gray-400" size={20} />
              <div className="space-y-0.5">
                <Label className="text-base font-bold">{t('high_contrast') || 'High Contrast'}</Label>
                <p className="text-xs text-gray-500">{t('high_contrast_desc') || 'Increase visibility'}</p>
              </div>
            </div>
            <Switch checked={highContrast} onCheckedChange={setHighContrast} />
          </div>

          {/* Reduced Motion */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <EyeOff className="text-gray-400" size={20} />
              <div className="space-y-0.5">
                <Label className="text-base font-bold">{t('reduced_motion') || 'Reduced Motion'}</Label>
                <p className="text-xs text-gray-500">{t('reduced_motion_desc') || 'Stop all animations'}</p>
              </div>
            </div>
            <Switch checked={reducedMotion} onCheckedChange={setReducedMotion} />
          </div>

          {/* Simplified Healthcare Communication */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="text-gray-400" size={20} />
              <div className="space-y-0.5">
                <Label className="text-base font-bold">{t('simplified_mode') || 'Simplified Access'}</Label>
                <p className="text-xs text-gray-500">{t('simplified_mode_desc') || 'Plain language medical info'}</p>
              </div>
            </div>
            <Switch checked={simplifiedMode} onCheckedChange={setSimplifiedMode} />
          </div>

          {/* Voice Activation */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mic className="text-gray-400" size={20} />
              <div className="space-y-0.5">
                <Label className="text-base font-bold">{t('voice_access') || 'Voice Accessibility'}</Label>
                <p className="text-xs text-gray-500">{t('voice_access_desc') || 'Enable STT and TTS support'}</p>
              </div>
            </div>
            <Switch checked={voiceEnabled} onCheckedChange={setVoiceEnabled} />
          </div>

          {/* Reading Mode */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Maximize2 className="text-gray-400" size={20} />
              <div className="space-y-0.5">
                <Label className="text-base font-bold">{t('reading_mode') || 'Reading Mode'}</Label>
                <p className="text-xs text-gray-500">{t('reading_mode_desc') || 'Immersive content focus'}</p>
              </div>
            </div>
            <Switch checked={readingMode} onCheckedChange={setReadingMode} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
