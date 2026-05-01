import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Type, 
  Eye, 
  Volume2, 
  MousePointer2, 
  Settings2,
  Check,
  Languages,
  Accessibility as AccessibilityIcon,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { haptics } from '@/src/lib/haptics';
import { useAccessibility } from '@/src/hooks/use-accessibility';

export function MobileAccessibilityPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { voiceEnabled, setVoiceEnabled, fontSize, setFontSize, highContrast, toggleHighContrast } = useAccessibility();

  const toggleOpen = () => {
    haptics.light();
    setIsOpen(!isOpen);
  };

  const fontSizes: ('small' | 'medium' | 'large' | 'extra-large')[] = ['small', 'medium', 'large', 'extra-large'];
  const currentIndex = fontSizes.indexOf(fontSize);

  return (
    <>
      <Button 
        onClick={toggleOpen}
        variant="outline"
        className="fixed left-6 bottom-24 shadow-xl shadow-blue-900/10 h-14 w-14 rounded-2xl bg-white border-blue-100 text-blue-600 z-[40] transition-all active:scale-95 group"
      >
        <AccessibilityIcon className="group-hover:rotate-12 transition-transform" />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[90]"
              onClick={toggleOpen}
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[3rem] p-8 z-[100] shadow-2xl border-t border-gray-100"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight">Accessibility</h3>
                  <p className="text-sm text-gray-500">Universal design for everyone.</p>
                </div>
                <Button variant="ghost" size="icon" onClick={toggleOpen} className="rounded-full h-12 w-12 bg-gray-50">
                  <X />
                </Button>
              </div>

              <div className="space-y-4">
                <Card className="p-5 flex items-center justify-between border-gray-100 rounded-2xl shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                      <Volume2 size={24} />
                    </div>
                    <div>
                      <Label className="font-bold text-gray-900">Voice Navigation</Label>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Screen reader mode</p>
                    </div>
                  </div>
                  <Switch checked={voiceEnabled} onCheckedChange={(val) => setVoiceEnabled(val)} />
                </Card>

                <Card className="p-5 space-y-4 border-gray-100 rounded-2xl shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
                        <Type size={24} />
                      </div>
                      <div>
                        <Label className="font-bold text-gray-900">Text Size</Label>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Dynamic Adjustment</p>
                      </div>
                    </div>
                    <span className="font-black text-purple-600 uppercase text-[10px] tracking-widest">{fontSize}</span>
                  </div>
                  <Slider 
                    value={[currentIndex]} 
                    min={0} 
                    max={3} 
                    step={1} 
                    onValueChange={(vals) => setFontSize(fontSizes[vals[0]])}
                    className="py-4"
                  />
                </Card>

                <Card className="p-5 flex items-center justify-between border-gray-100 rounded-2xl shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-orange-50 text-orange-600 rounded-xl">
                      <Eye size={24} />
                    </div>
                    <div>
                      <Label className="font-bold text-gray-900">High Contrast</Label>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Visibility Boost</p>
                    </div>
                  </div>
                  <Switch checked={highContrast} onCheckedChange={toggleHighContrast} />
                </Card>
              </div>

              <Button 
                onClick={toggleOpen} 
                className="w-full h-16 rounded-[2rem] bg-gray-900 text-white font-black text-lg mt-8 shadow-xl active:scale-95 transition-transform"
              >
                SAVE PREFERENCES
              </Button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
