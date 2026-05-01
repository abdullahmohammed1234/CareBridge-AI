import { motion, AnimatePresence } from 'motion/react';
import { WifiOff, Wifi, Info } from 'lucide-react';
import { useConnectivity } from '@/src/hooks/use-connectivity';

export function OfflineBanner() {
  const { isOnline, isLowBandwidth } = useConnectivity();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-destructive text-destructive-foreground py-2 px-4 flex items-center justify-center gap-2 text-sm font-medium overflow-hidden"
        >
          <WifiOff className="w-4 h-4" />
          <span>You are currently offline. Some features may be limited.</span>
        </motion.div>
      )}
      {isOnline && isLowBandwidth && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-amber-500 text-white py-2 px-4 flex items-center justify-center gap-2 text-sm font-medium overflow-hidden"
        >
          <Info className="w-4 h-4" />
          <span>Low-bandwidth mode active. Minimizing data usage.</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
