import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { AdminSidebar } from './AdminSidebar';
import { motion } from 'motion/react';
import { useAccessibility } from '@/src/hooks/use-accessibility';
import { cn } from '@/lib/utils';

// Mock authentication check
const useAdminAuth = () => {
  // In a real app, this would check a token or context
  // For the demo, we'll assume "admin" is allowed
  return { isAuthenticated: true, isAdmin: true };
};

const AdminLayout: React.FC = () => {
  const { isAuthenticated, isAdmin } = useAdminAuth();
  const { highContrast } = useAccessibility();

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className={cn(
      "flex min-h-screen bg-[#f8fafc]",
      highContrast && "bg-white text-black"
    )}>
      {/* Visual background accents */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] rounded-full bg-blue-100/50 blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[30%] h-[30%] rounded-full bg-indigo-100/50 blur-[120px]" />
      </div>

      <AdminSidebar />
      
      <main className="flex-1 overflow-y-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Outlet />
        </motion.div>
        
        <footer className="p-8 border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>© 2026 CareBridge AI Foundation. Data provided for humanitarian reporting purposes.</p>
            <div className="flex gap-6">
              <button className="hover:text-primary transition-colors">Data Privacy Policy</button>
              <button className="hover:text-primary transition-colors">Ethics & AI Transparency</button>
              <button className="hover:text-primary transition-colors">Technical Support</button>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default AdminLayout;
