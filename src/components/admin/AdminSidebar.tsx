import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Activity, 
  Map, 
  Siren, 
  FileText, 
  Settings as SettingsIcon, 
  LogOut,
  Hospital,
  BarChart3
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from 'sonner';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/admin' },
  { icon: BarChart3, label: 'Health Insights', path: '/admin/insights' },
  { icon: Siren, label: 'Emergency Analytics', path: '/admin/emergency' },
  { icon: Hospital, label: 'Facility Metrics', path: '/admin/clinics' },
  { icon: FileText, label: 'NGO Reports', path: '/admin/reports' },
];

export const AdminSidebar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <aside className="w-64 h-screen border-r bg-white/40 backdrop-blur-3xl sticky top-0 flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-primary">CareBridge <span className="text-black">HQ</span></span>
        </div>
        
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                isActive 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-muted-foreground hover:bg-white/60 hover:text-black"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
      
      <div className="mt-auto p-6 space-y-4">
        <Separator className="bg-gray-200" />
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-3 rounded-xl text-muted-foreground hover:text-black hover:bg-white/60"
          onClick={() => toast.info("Admin settings are managed by organization policy.")}
        >
          <SettingsIcon className="w-4 h-4" />
          Settings
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-3 rounded-xl text-rose-500 hover:text-rose-600 hover:bg-rose-50"
          onClick={() => navigate('/')}
        >
          <LogOut className="w-4 h-4" />
          Exit Dashboard
        </Button>
      </div>
    </aside>
  );
};
