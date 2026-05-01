import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Pill, 
  AlertTriangle, 
  TrendingUp, 
  Wifi, 
  WifiOff, 
  ArrowRight,
  Settings,
  MoreVertical,
  X,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatDistanceToNow } from 'date-fns';

type NotificationType = 'medication' | 'emergency' | 'sync' | 'clinic' | 'ai';

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'emergency',
    title: 'Emergency Alert',
    message: 'High heat warning in your region. View cooling centers.',
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    read: false,
    priority: 'high'
  },
  {
    id: '2',
    type: 'medication',
    title: 'Medication Reminder',
    message: 'Time for your daily Zinc supplement. Taken with meal.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    read: false,
    priority: 'medium'
  },
  {
    id: '3',
    type: 'sync',
    title: 'Sync Complete',
    message: 'Successfully updated 12 medication records to cloud.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
    read: true,
    priority: 'low'
  },
  {
    id: '4',
    type: 'ai',
    title: 'Health Insight',
    message: 'Symptom history shows improvement. View analysis.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    read: true,
    priority: 'medium'
  }
];

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...prev, ...n, read: true })));
  };

  const removeNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case 'medication': return <Pill className="text-blue-500" />;
      case 'emergency': return <AlertTriangle className="text-red-500" />;
      case 'sync': return <Wifi className="text-green-500" />;
      case 'ai': return <MessageSquare className="text-purple-500" />;
      default: return <Bell className="text-gray-500" />;
    }
  };

  return (
    <div className="relative">
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-full relative"
      >
        <Bell size={24} />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white font-black">
            {unreadCount}
          </span>
        )}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
              onClick={() => setIsOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-gray-100 z-[70] overflow-hidden"
            >
              <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-white sticky top-0">
                <div>
                  <h3 className="font-black text-xl tracking-tight">Updates</h3>
                  <p className="text-[10px] text-teal-600 font-bold uppercase tracking-widest mt-1">
                    {unreadCount} UNREAD ALERTS
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10" onClick={markAllRead}>
                    <Settings size={18} />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10" onClick={() => setIsOpen(false)}>
                    <X size={18} />
                  </Button>
                </div>
              </div>

              <ScrollArea className="h-[400px]">
                <div className="p-3 space-y-2">
                  {notifications.length === 0 ? (
                    <div className="py-12 flex flex-col items-center text-center space-y-4">
                      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                        <Bell size={32} />
                      </div>
                      <p className="text-gray-400 font-bold">All caught up!</p>
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <motion.div 
                        key={n.id}
                        layout
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className={`group relative p-4 rounded-2xl border transition-all cursor-pointer ${
                          n.read ? 'bg-white border-transparent grayscale italic' : 'bg-white border-gray-100 shadow-sm'
                        }`}
                      >
                        <div className="flex gap-4">
                          <div className={`p-2 h-10 w-10 flex-shrink-0 rounded-xl flex items-center justify-center ${
                            n.read ? 'bg-gray-50' : 'bg-teal-50'
                          }`}>
                            {getIcon(n.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-gray-900 truncate">{n.title}</h4>
                              <span className="text-[10px] text-gray-400 font-black">
                                {formatDistanceToNow(n.timestamp)}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                              {n.message}
                            </p>
                          </div>
                        </div>
                        
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 bg-white shadow-md border border-gray-100 rounded-full w-7 h-7"
                          onClick={(e) => removeNotification(n.id, e)}
                        >
                          <X size={14} />
                        </Button>
                      </motion.div>
                    ))
                  )}
                </div>
              </ScrollArea>

              <div className="p-4 bg-gray-50 border-t border-gray-100">
                <Button className="w-full h-11 rounded-xl bg-white border border-gray-200 text-gray-900 shadow-sm font-bold text-xs hover:bg-gray-100">
                  View Notification History <ArrowRight size={14} className="ml-2" />
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
