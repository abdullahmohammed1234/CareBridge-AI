import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/src/lib/db';
import { Cloud, CloudOff, RefreshCw, Check, AlertCircle } from 'lucide-react';
import { useConnectivity } from '@/src/hooks/use-connectivity';

export function OfflineSyncIndicator() {
  const { isOnline } = useConnectivity();
  const pendingCount = useLiveQuery(() => db.offlineQueue.count()) ?? 0;
  
  return (
    <AnimatePresence>
      {!isOnline || pendingCount > 0 ? (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="fixed bottom-28 left-1/2 -translate-x-1/2 z-40"
        >
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full shadow-lg backdrop-blur-md border ${
            !isOnline 
              ? 'bg-amber-600/95 text-white border-white/20' 
              : 'bg-teal-600/95 text-white border-white/20'
          }`}>
            {!isOnline ? (
              <CloudOff size={14} className="animate-pulse" />
            ) : pendingCount > 0 ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              >
                <RefreshCw size={14} />
              </motion.div>
            ) : (
              <Check size={14} />
            )}
            
            <span className="text-[9px] font-black uppercase tracking-widest whitespace-nowrap">
              {!isOnline 
                ? 'Offline' 
                : pendingCount > 0 
                  ? `Syncing ${pendingCount}...` 
                  : 'Cloud Synced'}
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
