import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAccessibility } from '@/src/hooks/use-accessibility';
import { useTranslation } from 'react-i18next';
import { BookOpen, BookText, Share2, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SimplifiedTextCardProps {
  standardText: string;
  simplifiedText?: string;
  title?: string;
  className?: string;
}

export function SimplifiedTextCard({ standardText, simplifiedText, title, className }: SimplifiedTextCardProps) {
  const { simplifiedMode } = useAccessibility();
  const [internalMode, setInternalMode] = useState<'standard' | 'simplified'>(simplifiedMode ? 'simplified' : 'standard');
  const { t } = useTranslation();

  const activeMode = simplifiedMode ? 'simplified' : internalMode;

  const content = (activeMode === 'simplified' && simplifiedText) ? simplifiedText : standardText;

  return (
    <Card className={`overflow-hidden border-none shadow-sm bg-card hover:shadow-md transition-all ${className}`}>
      <CardContent className="p-0">
        <div className="flex items-center justify-between p-4 border-b border-gray-100/50 bg-muted/20">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">{title || t('health_info')}</span>
          </div>
          <div className="flex items-center gap-1 bg-background rounded-full p-1 border">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setInternalMode('standard')}
              className={`h-7 px-3 rounded-full text-[10px] font-bold uppercase transition-all ${activeMode === 'standard' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground'}`}
            >
              Standard
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setInternalMode('simplified')}
              className={`h-7 px-3 rounded-full text-[10px] font-bold uppercase transition-all ${activeMode === 'simplified' ? 'bg-teal-600 text-white shadow-sm' : 'text-muted-foreground'}`}
            >
              Simplified
            </Button>
          </div>
        </div>
        
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="prose prose-sm max-w-none text-foreground font-medium leading-relaxed"
            >
              {content}
            </motion.div>
          </AnimatePresence>
          
          <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-end gap-2">
            <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full">
              <Share2 size={14} />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full">
              <Copy size={14} />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
