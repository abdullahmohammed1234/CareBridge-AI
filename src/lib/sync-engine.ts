import { db, OfflineAction } from './db';
import { nanoid } from 'nanoid';

class SyncEngine {
  private isSyncing = false;
  private interval: NodeJS.Timeout | null = null;

  start() {
    if (this.interval) return;
    
    // Check every 30 seconds if online
    this.interval = setInterval(() => {
      if (navigator.onLine) {
        this.sync().catch(err => console.error("Periodic sync failed:", err));
      }
    }, 30000);

    // Also sync immediately when coming online
    window.addEventListener('online', () => {
      this.sync().catch(err => console.error("Online event sync failed:", err));
    });
    
    // Initial sync
    if (navigator.onLine) {
      this.sync().catch(err => console.error("Initial sync failed:", err));
    }
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  async enqueue(type: OfflineAction['type'], payload: any) {
    const action: OfflineAction = {
      id: nanoid(),
      type,
      payload,
      timestamp: Date.now(),
      retryCount: 0,
      status: 'pending'
    };

    await db.offlineQueue.add(action);

    if (navigator.onLine) {
      this.sync().catch(err => console.error("Enqueue sync failed:", err));
    }

    return action.id;
  }

  async sync() {
    if (this.isSyncing || !navigator.onLine) return;
    this.isSyncing = true;

    try {
      const pendingActions = await db.offlineQueue
        .where('status')
        .anyOf(['pending', 'failed'])
        .sortBy('timestamp');

      for (const action of pendingActions) {
        try {
          await db.offlineQueue.update(action.id!, { status: 'syncing' });
          
          // Simulate API call based on type
          await this.processAction(action);
          
          await db.offlineQueue.delete(action.id!);
          await db.syncEvents.add({
            id: nanoid(),
            type: action.type,
            timestamp: Date.now(),
            status: 'success'
          });
        } catch (error) {
          console.error(`Failed to sync action ${action.id}:`, error);
          await db.offlineQueue.update(action.id!, {
            status: 'failed',
            retryCount: (action.retryCount || 0) + 1
          });
          await db.syncEvents.add({
            id: nanoid(),
            type: action.type,
            timestamp: Date.now(),
            status: 'failure',
            error: error instanceof Error ? error.message : JSON.stringify(error)
          });
        }
      }
    } catch (outerError: any) {
      // AbortError usually happens during page refresh or database closure
      if (outerError?.name === 'AbortError' || outerError?.message?.includes('connection was closed')) {
        console.warn('Sync aborted: Database connection closed.');
      } else {
        console.error('Critical sync engine error:', outerError);
      }
    } finally {
      this.isSyncing = false;
    }
  }

  private async processAction(action: OfflineAction) {
    // In a real app, this would be actual API calls
    // For now, we simulate success after a delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    switch (action.type) {
      case 'message':
        console.log('Syncing message:', action.payload);
        break;
      case 'clinic_save':
        console.log('Syncing clinic save:', action.payload);
        break;
      case 'reminder':
        console.log('Syncing reminder update:', action.payload);
        break;
      default:
        break;
    }
  }
}

export const syncEngine = new SyncEngine();
// Do not start here, start once in App.tsx
