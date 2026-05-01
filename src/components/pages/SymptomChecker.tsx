import { useState } from 'react';
import { AIChatWindow } from '@/src/components/ai/AIChatWindow';
import { ChatSidebar } from '@/src/components/ai/ChatSidebar';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMediaQuery } from '@/src/hooks/use-media-query';

export default function SymptomChecker() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)");

  const handleNew = () => {
    setActiveId(null);
    if (isMobile) setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-[calc(100vh-65px)] overflow-hidden bg-background">
      {/* Mobile Sidebar Toggle */}
      <AnimatePresence>
        {isMobile && !isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute left-4 top-4 z-50"
          >
            <Button size="icon" variant="outline" onClick={() => setIsSidebarOpen(true)} className="rounded-xl shadow-lg">
              <Menu className="h-5 w-5" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar for History */}
      <motion.div
        className={isMobile ? "absolute inset-y-0 left-0 z-50" : "relative"}
        initial={isMobile ? { x: -320 } : false}
        animate={isMobile ? { x: isSidebarOpen ? 0 : -320 } : { x: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
      >
        <div className="h-full flex relative">
          <ChatSidebar 
            activeId={activeId} 
            onSelect={(id) => {
              setActiveId(id);
              if (isMobile) setIsSidebarOpen(false);
            }} 
            onNew={handleNew}
          />
          {isMobile && isSidebarOpen && (
            <Button 
              size="icon" 
              variant="ghost" 
              onClick={() => setIsSidebarOpen(false)} 
              className="absolute -right-12 top-4 bg-background border"
            >
              <X className="h-5 w-5" />
            </Button>
          )}
        </div>
      </motion.div>

      {/* Overlay for mobile sidebar */}
      {isMobile && isSidebarOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSidebarOpen(false)}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm z-40"
        />
      )}

      {/* Main Chat Interface */}
      <main className="flex-1 min-w-0 min-h-0 flex flex-col p-0 md:p-4 bg-muted/30">
        <div className="w-full h-full max-w-5xl mx-auto md:p-4 overflow-hidden flex flex-col">
          <AIChatWindow key={activeId} initialConversationId={activeId} />
        </div>
      </main>
    </div>
  );
}

