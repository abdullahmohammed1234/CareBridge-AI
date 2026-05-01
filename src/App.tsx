/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { 
  LayoutDashboard, 
  Stethoscope, 
  MapPin, 
  BookOpen, 
  Siren, 
  Pill,
  Menu, 
  X, 
  Globe,
  WifiOff,
  Search,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Zap,
  Download,
  Bell,
  Heart,
  User
} from 'lucide-react';
import { useState, useEffect, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { navigation } from './constants';
import { db } from '@/src/lib/db';
import { useConnectivity } from '@/src/hooks/use-connectivity';
import { OfflineBanner } from '@/src/components/offline/OfflineBanner';
import { SyncStatusIndicator } from '@/src/components/offline/SyncStatusIndicator';
import { syncEngine } from '@/src/lib/sync-engine';
import { AccessibilityProvider } from '@/src/hooks/use-accessibility';
import { AccessibilityPanel } from '@/src/components/ai/AccessibilityPanel';
import { OnboardingFlow } from '@/src/components/mobile/OnboardingFlow';
import { NotificationCenter } from '@/src/components/mobile/NotificationCenter';
import { useMobileNative } from '@/src/hooks/use-mobile-native';
import { OfflineSyncIndicator } from '@/src/components/mobile/OfflineSyncIndicator';
import { MobileAccessibilityPanel } from '@/src/components/mobile/MobileAccessibilityPanel';
import { MobileTabBar } from '@/src/components/mobile/MobileTabBar';

import { Toaster } from '@/components/ui/sonner';

// Pages
import LandingPage from '@/src/components/pages/LandingPage';
import Dashboard from '@/src/components/pages/Dashboard';
import SymptomChecker from '@/src/components/pages/SymptomChecker';
import Clinics from '@/src/components/pages/ClinicFinder';
import Education from '@/src/components/pages/HealthEducation';
import Emergency from '@/src/components/pages/Emergency';
import { MedicationDashboard } from '@/src/components/pages/MedicationDashboard';

// Admin
import AdminLayout from '@/src/components/admin/AdminLayout';
import AdminOverview from '@/src/components/admin/AdminOverview';
import PublicHealthInsights from '@/src/components/admin/PublicHealthInsights';
import EmergencyAnalytics from '@/src/components/admin/EmergencyAnalytics';
import ClinicMetrics from '@/src/components/admin/ClinicMetrics';
import NGOReporter from '@/src/components/admin/NGOReporter';

function NavIcon({ name, ...props }: { name: string; [key: string]: any }) {
  const icons: Record<string, any> = {
    LayoutDashboard,
    Stethoscope,
    MapPin,
    Pill,
    BookOpen,
    Sirens: Siren,
  };
  const Icon = icons[name] || LayoutDashboard;
  return <Icon {...props} />;
}

function MainLayout({ children }: { children: ReactNode }) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { isOnline } = useConnectivity();
  useMobileNative(); // Initialize mobile behaviors

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    const isRtl = lng === 'ar';
    document.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#141414] font-sans selection:bg-teal-100 overflow-x-hidden flex flex-col">
      <OfflineBanner />
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 group">
            <motion.div 
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              whileHover={{ scale: 1.1, rotate: 10 }}
              className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-teal-500/20"
            >
              <Stethoscope size={24} />
            </motion.div>
            <h1 className="text-xl font-black tracking-tighter text-gray-900 uppercase font-heading group-hover:text-teal-600 transition-colors">
              CareBridge<span className="text-teal-600">AI</span>
            </h1>
          </Link>
          <div className="hidden sm:block">
            <SyncStatusIndicator />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isOnline && (
            <Badge variant="outline" className="bg-orange-50 text-orange-600 border-orange-200 gap-1 hidden lg:flex">
              <WifiOff size={12} /> {t('offline_mode')}
            </Badge>
          )}
          
          <div className="flex items-center gap-2">
            <AccessibilityPanel />
            <Select value={i18n.language} onValueChange={changeLanguage}>
              <SelectTrigger className="w-[80px] sm:w-[110px] rounded-full h-8 bg-gray-50 border-gray-100 font-bold text-[10px] uppercase tracking-widest">
                <SelectValue placeholder="LANG" />
              </SelectTrigger>
              <SelectContent align="end" className="bg-white">
                <SelectItem value="en">EN • English</SelectItem>
                <SelectItem value="ar">AR • العربية</SelectItem>
                <SelectItem value="hi">HI • हिन्दी</SelectItem>
                <SelectItem value="es">ES • Español</SelectItem>
                <SelectItem value="fr">FR • Français</SelectItem>
                <SelectItem value="sw">SW • Swahili</SelectItem>
                <SelectItem value="pt">PT • Português</SelectItem>
                <SelectItem value="bn">BN • বাংলা</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <NotificationCenter />
        </div>
      </header>

      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-64 h-[calc(100vh-65px)] bg-white border-r border-gray-100 p-4 sticky top-[65px]">
          <nav className="space-y-1 flex-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.path;
              return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all group ${
                  isActive
                    ? 'bg-teal-50 text-teal-700 font-bold'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <NavIcon name={item.icon} size={20} className={isActive ? 'text-teal-600' : 'group-hover:text-teal-500 transition-colors'} />
                <span className="text-sm tracking-tight">{t(item.name.toLowerCase().replace(' ', '_'))}</span>
              </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-4 border-t border-gray-100 space-y-4">
            <Link to="/admin" className="flex items-center gap-3 px-4 py-2 text-xs font-bold text-teal-600 hover:bg-teal-50 rounded-xl transition-colors">
              <ShieldCheck size={14} />
              {t('admin_dashboard')}
            </Link>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
               <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-black">U</div>
               <div>
                  <p className="text-xs font-bold text-gray-900 leading-none">Guest User</p>
                  <p className="text-[9px] text-teal-600 tracking-widest uppercase font-black mt-1">Local Mode</p>
               </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-145px)] md:min-h-[calc(100vh-65px)] relative overflow-hidden flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <ScrollArea className="h-full">
                {children}
              </ScrollArea>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating native-style indicators */}
      <OfflineSyncIndicator />
      <div className="md:hidden">
        <MobileAccessibilityPanel />
      </div>

      {/* Mobile Bottom Nav - Styled for Native Feel */}
      <MobileTabBar navigation={navigation} NavIcon={NavIcon} />
      
      {/* Spacer for floating mobile nav */}
      <div className="h-24 md:hidden" />
    </div>
  );
}

export default function App() {
  const [onboardingComplete, setOnboardingComplete] = useState<boolean | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    // Check local storage for onboarding status
    const completed = localStorage.getItem('carebridge_onboarding_complete') === 'true';
    setOnboardingComplete(completed);
    
    // Start sync engine
    syncEngine.start();
  }, []);

  const handleCompleteOnboarding = () => {
    localStorage.setItem('carebridge_onboarding_complete', 'true');
    setOnboardingComplete(true);
  };

  if (onboardingComplete === null) return null; // Loading state

  // If user hasn't completed onboarding, handle the flow
  if (!onboardingComplete) {
    if (!started) {
      return <LandingPage onStart={() => setStarted(true)} />;
    }
    return <OnboardingFlow onComplete={handleCompleteOnboarding} />;
  }

  return (
    <BrowserRouter>
      <AccessibilityProvider>
        <Toaster position="top-center" richColors />
        <Routes>
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="insights" element={<PublicHealthInsights />} />
            <Route path="emergency" element={<EmergencyAnalytics />} />
            <Route path="clinics" element={<ClinicMetrics />} />
            <Route path="reports" element={<NGOReporter />} />
          </Route>

          {/* Consumer Routes */}
          <Route path="*" element={
            <MainLayout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/symptoms" element={<SymptomChecker />} />
                <Route path="/clinics" element={<Clinics />} />
                <Route path="/education" element={<Education />} />
                <Route path="/emergency" element={<Emergency />} />
                <Route path="/medications" element={<MedicationDashboard />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </MainLayout>
          } />
        </Routes>
      </AccessibilityProvider>
    </BrowserRouter>
  );
}

