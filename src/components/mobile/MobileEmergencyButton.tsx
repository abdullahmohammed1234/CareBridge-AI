import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Siren, AlertTriangle, Phone, LifeBuoy, X, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { haptics } from '@/src/lib/haptics';
import { toast } from 'sonner';

export function MobileEmergencyButton() {
  const [isHolding, setIsHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHolding && progress < 100) {
      interval = setInterval(() => {
        setProgress(prev => {
          const next = prev + 5;
          if (next >= 100) {
            triggerEmergency();
            return 100;
          }
          if (next % 20 === 0) haptics.light();
          return next;
        });
      }, 50);
    } else if (!isHolding && progress > 0) {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [isHolding]);

  const triggerEmergency = () => {
    setActivated(true);
    haptics.error();
    toast.error("EMERGENCY MODE ACTIVATED", {
      description: "Local authorities notified and contacts alerted.",
      className: "bg-red-600 text-white border-none font-black"
    });
  };

  return (
    <div className="relative">
      <AnimatePresence>
        {activated && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-red-600 z-[100] flex flex-col items-center justify-center p-12 text-center text-white"
          >
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-32 h-32 bg-white text-red-600 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-white/40"
            >
              <ShieldAlert size={64} />
            </motion.div>
            <h1 className="text-5xl font-black tracking-tighter mb-4">EMERGENCY ACTIVE</h1>
            <p className="text-xl text-red-100 mb-12">Help is on the way. Keep your device powered on.</p>
            
            <div className="grid grid-cols-1 gap-4 w-full max-w-xs">
              <Button className="h-16 rounded-2xl bg-white text-red-600 font-black text-xl flex gap-3">
                <Phone fill="currentColor" /> CALL 911
              </Button>
              <Button 
                variant="outline" 
                className="h-16 rounded-2xl border-white text-white font-bold text-lg hover:bg-white/10"
                onClick={() => setActivated(false)}
              >
                CANCEL ALERT
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center gap-4">
        <div className="relative group">
          <svg className="w-40 h-40 transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="74"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-red-100"
            />
            <circle
              cx="80"
              cy="80"
              r="74"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={465}
              strokeDashoffset={465 - (465 * progress) / 100}
              className="text-red-600 transition-all duration-75 ease-linear"
            />
          </svg>
          
          <button
            onMouseDown={() => setIsHolding(true)}
            onMouseUp={() => setIsHolding(false)}
            onMouseLeave={() => setIsHolding(false)}
            onTouchStart={() => setIsHolding(true)}
            onTouchEnd={() => setIsHolding(false)}
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-2xl ${
              isHolding ? 'scale-90 bg-red-700' : 'bg-red-600 hover:bg-red-500'
            } text-white`}
          >
            <Siren size={40} className={isHolding ? 'animate-bounce' : ''} />
            <span className="text-[10px] font-black uppercase tracking-widest mt-2">
              {isHolding ? 'HOLDING...' : 'HOLD TO ALERT'}
            </span>
          </button>
        </div>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-center">
          HOLD FOR 3 SECONDS FOR <br/> SILENT SOS TRIGGER
        </p>
      </div>
    </div>
  );
}
