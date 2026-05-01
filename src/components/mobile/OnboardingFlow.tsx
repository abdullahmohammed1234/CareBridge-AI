import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Globe, 
  Accessibility, 
  Camera, 
  Bell, 
  MapPin, 
  CheckCircle2,
  Stethoscope,
  ShieldCheck,
  Zap,
  Volume2
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface OnboardingFlowProps {
  onComplete: () => void;
}

const steps = [
  'welcome',
  'language',
  'accessibility',
  'permissions',
  'features',
  'ready'
];

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const { t, i18n } = useTranslation();
  const [permissions, setPermissions] = useState({
    camera: false,
    notifications: false,
    location: false
  });

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    const isRtl = lng === 'ar';
    document.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
  };

  const requestPermission = async (type: 'camera' | 'notifications' | 'location') => {
    try {
      if (type === 'camera') {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          toast.error("Camera not supported on this device/browser.");
          return;
        }
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach(track => track.stop());
        setPermissions(prev => ({ ...prev, camera: true }));
        toast.success("Camera access granted");
      } else if (type === 'notifications') {
        if (!('Notification' in window)) {
          toast.error("Notifications not supported on this browser.");
          return;
        }
        const result = await Notification.requestPermission();
        if (result === 'granted') {
          setPermissions(prev => ({ ...prev, notifications: true }));
          toast.success("Notifications enabled");
        }
      } else if (type === 'location') {
        if (!navigator.geolocation) {
          toast.error("Location not supported on this device.");
          return;
        }
        navigator.geolocation.getCurrentPosition(
          () => {
            setPermissions(prev => ({ ...prev, location: true }));
            toast.success("Location access granted");
          },
          (err) => {
            console.error('Location error:', err);
            toast.error("Location access denied or failed.");
          }
        );
      }
    } catch (error) {
      console.error(`${type} permission denied:`, error);
      toast.error(`Failed to enable ${type}.`);
    }
  };

  const renderStep = () => {
    switch (steps[currentStep]) {
      case 'welcome':
        return (
          <motion.div 
            key="welcome"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center text-center space-y-8"
          >
            <div className="w-24 h-24 bg-teal-600 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl shadow-teal-500/40">
              <Stethoscope size={48} />
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-black tracking-tight text-gray-900 leading-none">
                WELCOME TO <br/>
                <span className="text-teal-600">CAREBRIDGE AI</span>
              </h2>
              <p className="text-gray-500 max-w-xs mx-auto">
                Bridging the health gap for every community, anywhere in the world.
              </p>
            </div>
            <Button onClick={nextStep} className="w-full h-14 rounded-2xl bg-gray-900 text-white font-bold text-lg group">
              Get Started <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        );

      case 'language':
        return (
          <motion.div 
            key="language"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-teal-600">
                <Globe size={24} />
                <h3 className="text-xs font-black uppercase tracking-widest">Global Access</h3>
              </div>
              <h2 className="text-3xl font-black tracking-tight">Your Language</h2>
              <p className="text-gray-500">Choose your preferred language for medical guidance.</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { code: 'en', name: 'English' },
                { code: 'ar', name: 'العربية' },
                { code: 'es', name: 'Español' },
                { code: 'fr', name: 'Français' },
                { code: 'hi', name: 'हिन्दी' },
                { code: 'sw', name: 'Swahili' }
              ].map((lang) => (
                <Card 
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`p-4 cursor-pointer border-2 transition-all rounded-2xl flex items-center justify-center ${
                    i18n.language.startsWith(lang.code) 
                      ? 'border-teal-600 bg-teal-50 text-teal-700 shadow-lg shadow-teal-500/10' 
                      : 'border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <span className="font-bold">{lang.name}</span>
                </Card>
              ))}
            </div>

            <Button onClick={nextStep} className="w-full h-14 rounded-2xl bg-teal-600 text-white font-bold">
              Continue
            </Button>
          </motion.div>
        );

      case 'accessibility':
        return (
          <motion.div 
            key="accessibility"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-blue-500">
                <Accessibility size={24} />
                <h3 className="text-xs font-black uppercase tracking-widest">Inclusive Tech</h3>
              </div>
              <h2 className="text-3xl font-black tracking-tight">Accessibility</h2>
              <p className="text-gray-500">Configure CareBridge to meet your needs.</p>
            </div>

            <div className="space-y-4">
              <Card className="p-5 rounded-2xl border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                    <Volume2 size={20} />
                  </div>
                  <div>
                    <Label className="font-bold">Voice Support</Label>
                    <p className="text-[10px] text-gray-500">Audible guidance for all menus</p>
                  </div>
                </div>
                <Switch />
              </Card>

              <Card className="p-5 rounded-2xl border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-50 text-orange-600 rounded-xl">
                    <Zap size={20} />
                  </div>
                  <div>
                    <Label className="font-bold">High Contrast</Label>
                    <p className="text-[10px] text-gray-500">Optimized for visibility</p>
                  </div>
                </div>
                <Switch />
              </Card>
            </div>

            <Button onClick={nextStep} className="w-full h-14 rounded-2xl bg-teal-600 text-white font-bold">
              Looks Good
            </Button>
          </motion.div>
        );

      case 'permissions':
        return (
          <motion.div 
            key="permissions"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-purple-600">
                <ShieldCheck size={24} />
                <h3 className="text-xs font-black uppercase tracking-widest">Secure & Private</h3>
              </div>
              <h2 className="text-3xl font-black tracking-tight">Native Features</h2>
              <p className="text-gray-500">Enable features to unlock the full mobile experience.</p>
            </div>

            <div className="space-y-3">
              <PermissionRow 
                icon={<Camera size={20} />} 
                title="Camera" 
                desc="For scanning medications and prescriptions" 
                granted={permissions.camera}
                onGrant={() => requestPermission('camera')}
              />
              <PermissionRow 
                icon={<Bell size={20} />} 
                title="Notifications" 
                desc="Reminders for medications and alerts" 
                granted={permissions.notifications}
                onGrant={() => requestPermission('notifications')}
              />
              <PermissionRow 
                icon={<MapPin size={20} />} 
                title="Location" 
                desc="Find the nearest clinics in real-time" 
                granted={permissions.location}
                onGrant={() => requestPermission('location')}
              />
            </div>

            <Button onClick={nextStep} className="w-full h-14 rounded-2xl bg-teal-600 text-white font-bold">
              Continue
            </Button>
          </motion.div>
        );

      case 'features':
        return (
          <motion.div 
            key="features"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <h2 className="text-3xl font-black tracking-tight">App Mastery</h2>
              <p className="text-gray-500">Three tools to keep you healthy.</p>
            </div>

            <div className="space-y-4">
              {[
                { icon: <Zap className="text-yellow-500" />, title: "AI Triage", desc: "Instant symptom checking in any language." },
                { icon: <CheckCircle2 className="text-green-500" />, title: "Offline Sync", desc: "Your medical data stays with you, even without internet." },
                { icon: <ShieldCheck className="text-blue-500" />, title: "Privacy First", desc: "Local-first storage keeps your records secure." }
              ].map((f, i) => (
                <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex-shrink-0 mt-1">{f.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-900">{f.title}</h4>
                    <p className="text-sm text-gray-500">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={nextStep} className="w-full h-14 rounded-2xl bg-teal-600 text-white font-bold">
              Ready to Go
            </Button>
          </motion.div>
        );

      case 'ready':
        return (
          <motion.div 
            key="ready"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center space-y-8 py-12"
          >
            <motion.div 
              initial={{ rotate: -20, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: 'spring', damping: 10 }}
              className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center text-white shadow-2xl shadow-green-500/40"
            >
              <CheckCircle2 size={64} />
            </motion.div>
            <div className="space-y-4">
              <h2 className="text-4xl font-black tracking-tight">You're All Set!</h2>
              <p className="text-gray-500">Your health bridge is ready to cross.</p>
            </div>
            <Button onClick={onComplete} className="w-full h-16 rounded-[2rem] bg-teal-600 text-white font-black text-xl shadow-xl shadow-teal-500/30">
              LAUNCH APP
            </Button>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col p-8 overflow-y-auto">
      <div className="max-w-md mx-auto w-full flex-1 flex flex-col">
        {/* Progress bar */}
        <div className="flex gap-1 mb-12">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                i <= currentStep ? 'bg-teal-600' : 'bg-gray-100'
              }`}
            />
          ))}
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </div>

        {currentStep > 0 && currentStep < steps.length - 1 && (
          <Button 
            variant="ghost" 
            onClick={() => setCurrentStep(currentStep - 1)}
            className="mt-8 text-gray-400 font-bold"
          >
            Go Back
          </Button>
        )}
      </div>
    </div>
  );
}

function PermissionRow({ icon, title, desc, granted, onGrant }: any) {
  return (
    <Card className={`p-4 rounded-2xl flex items-center justify-between border-2 transition-all ${
      granted ? 'border-green-100 bg-green-50/30' : 'border-gray-100'
    }`}>
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-xl ${granted ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
          {icon}
        </div>
        <div>
          <h4 className="font-bold text-sm leading-none">{title}</h4>
          <p className="text-[10px] text-gray-500 mt-1">{desc}</p>
        </div>
      </div>
      {granted ? (
        <CheckCircle2 className="text-green-500" size={24} />
      ) : (
        <Button size="sm" variant="outline" onClick={onGrant} className="rounded-xl font-bold text-[10px] h-8">
          Enable
        </Button>
      )}
    </Card>
  );
}
