import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/src/lib/db';
import { RefreshCcw, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function SyncStatusIndicator() {
  const pendingCount = useLiveQuery(() => db.offlineQueue.count());
  const lastSync = useLiveQuery(() => db.syncEvents.orderBy('timestamp').last());

  if (pendingCount === undefined) return null;

  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground px-3 py-1 rounded-full bg-secondary/50 border border-border">
      {pendingCount > 0 ? (
        <>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            <RefreshCcw className="w-3 h-3 text-blue-500" />
          </motion.div>
          <span>Syncing {pendingCount} item{pendingCount > 1 ? 's' : ''}...</span>
        </>
      ) : lastSync?.status === 'success' ? (
        <>
          <CheckCircle2 className="w-3 h-3 text-green-500" />
          <span>Synced</span>
        </>
      ) : lastSync?.status === 'failure' ? (
        <>
          <AlertCircle className="w-3 h-3 text-destructive" />
          <span>Sync Error</span>
        </>
      ) : null}
    </div>
  );
}
