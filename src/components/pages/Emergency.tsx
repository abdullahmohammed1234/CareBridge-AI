import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Phone, 
  MapPin, 
  Share2,
  Siren,
  WifiOff,
  Zap,
  Activity,
  AlertCircle,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { motion, AnimatePresence } from 'motion/react';
import EmergencyContactManager from '@/src/components/emergency/EmergencyContactManager';
import FirstAidGuides from '@/src/components/emergency/FirstAidGuides';
import { MobileEmergencyButton } from '@/src/components/mobile/MobileEmergencyButton';
import { toast } from 'sonner';

export default function EmergencyView() {
  const { t } = useTranslation();
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleStatus = () => setIsOffline(!navigator.onLine);
    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    return () => {
        window.removeEventListener('online', handleStatus);
        window.removeEventListener('offline', handleStatus);
    };
  }, []);

  const shareLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const url = `https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`;
        if (navigator.share) {
          navigator.share({
            title: 'My Emergency Location',
            text: 'I need help. Here is my current location:',
            url
          }).catch(() => toast.error('Sharing failed'));
        } else {
          navigator.clipboard.writeText(url);
          toast.success('Location URL copied to clipboard');
        }
      }, () => toast.error('Location denied'));
    }
  };

  return (
    <div className="min-h-full bg-white p-4 md:p-8 flex flex-col gap-10 pb-32 max-w-5xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-center gap-6 pt-6">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4">
             <div className="p-3 bg-red-600 text-white rounded-2xl shadow-lg shadow-red-200">
                <Siren size={32} />
             </div>
             <div>
                <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase leading-none">{t('emergency')}</h2>
                {isOffline && <Badge className="bg-amber-100 text-amber-700 border-none uppercase text-[10px] mt-1"><WifiOff size={10} className="mr-1" /> Offline Access</Badge>}
             </div>
          </div>
          <p className="text-gray-500 font-medium tracking-tight mt-2 italic">Instant help protocols for underserved regions.</p>
        </div>
      </header>

      <div className="flex flex-col items-center py-12 bg-gray-50 rounded-[3rem] border border-gray-100 shadow-inner">
        <MobileEmergencyButton />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-10">
            {/* Quick Actions */}
            <section className="space-y-4">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-4">Immediate Utilities</h3>
                <div className="grid grid-cols-2 gap-4">
                    <Button 
                        onClick={shareLocation}
                        variant="outline" 
                        className="h-28 rounded-[32px] border-gray-100 bg-gray-50/50 hover:bg-white hover:border-teal-200 transition-all flex flex-col items-start p-6 gap-3 group"
                    >
                        <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Share2 size={20} />
                        </div>
                        <span className="text-sm font-black text-gray-900 uppercase tracking-tighter">Share Precise Location</span>
                    </Button>
                    <Button 
                        variant="outline" 
                        className="h-28 rounded-[32px] border-gray-100 bg-gray-50/50 hover:bg-white hover:border-orange-200 transition-all flex flex-col items-start p-6 gap-3 group"
                    >
                        <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Activity size={20} />
                        </div>
                        <span className="text-sm font-black text-gray-900 uppercase tracking-tighter">Nearby ER Access</span>
                    </Button>
                </div>
            </section>

            {/* Emergency Contacts */}
            <EmergencyContactManager />
        </div>

        <div className="space-y-10">
            {/* First Aid */}
            <FirstAidGuides />

            {/* AI Warning Context */}
            <Card className="rounded-[40px] border-none bg-amber-50/50 p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                    <AlertCircle size={80} className="text-amber-600" />
                </div>
                <div className="relative space-y-4">
                    <h4 className="text-lg font-black text-amber-900 leading-none flex items-center gap-2">
                        <AlertCircle size={24} /> AI Health Sentry
                    </h4>
                    <p className="text-sm text-amber-800/80 font-medium leading-relaxed italic">
                        "Your AI Assistant is monitoring for critical symptoms like chest pain, severe bleeding, or breathing difficulties. If detected, emergency options will automatically highlight."
                    </p>
                    <Button variant="link" className="p-0 text-amber-900 font-black uppercase text-[10px] tracking-widest h-auto">
                        Learn about critical triggers
                    </Button>
                </div>
            </Card>

            <div className="p-8 bg-gray-900 rounded-[40px] text-white space-y-6 shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,0,0,0.1),transparent)]" />
                <div className="relative">
                    <h4 className="text-lg font-black uppercase tracking-tighter mb-2">Satellite Bridge Active</h4>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">In remote areas with no cellular signal, CareBridge can transmit SOS signals via satellite data (where supported).</p>
                    <Button className="w-full h-14 bg-white text-black hover:bg-gray-100 rounded-2xl font-black uppercase tracking-widest">
                        Test SOS Signal
                    </Button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

