import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { 
  Stethoscope,
  Siren, 
  MapPin, 
  AlertTriangle,
  ArrowUpRight,
  Plus,
  Zap,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/src/lib/db';
import { Link } from 'react-router-dom';
import { haptics } from '@/src/lib/haptics';

export default function Dashboard() {
  const { t } = useTranslation();
  const recentLogs = useLiveQuery(() => db.symptomLogs.orderBy('timestamp').reverse().limit(3).toArray());
  const medications = useLiveQuery(() => db.medications.where('isActive').equals(1).toArray());

  const handleAction = () => {
    haptics.light();
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-12 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
            {t('dashboard')}
          </h2>
          <p className="text-gray-500 mt-1">{t('slogan')}</p>
        </div>
        <div className="flex gap-2">
          <Link to="/emergency" onClick={() => haptics.medium()}>
            <Button variant="destructive" className="rounded-full shadow-lg shadow-red-200">
              <Siren className="mr-2 h-4 w-4" /> {t('emergency')}
            </Button>
          </Link>
          <Link to="/symptoms" onClick={handleAction}>
            <Button className="rounded-full bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-200">
              <Plus className="mr-2 h-4 w-4" /> New Checkup
            </Button>
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Quick Stats */}
        <Card className="md:col-span-3 overflow-hidden border-none shadow-sm bg-gradient-to-br from-teal-500 to-teal-700 text-white">
          <CardContent className="p-6 flex flex-col justify-between h-full min-h-[160px]">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-teal-100 text-sm font-medium uppercase tracking-wider">Health Status</p>
                <h3 className="text-2xl font-bold mt-1">Everything looks good today</h3>
              </div>
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <Stethoscope size={24} />
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-teal-300 animate-pulse" />
                <span className="text-xs font-medium text-teal-50">Local Sync: Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-300" />
                <span className="text-xs font-medium text-teal-50">Storage: 4.2MB used</span>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Recent Symptom Checks */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-gray-800 tracking-tight flex items-center gap-2">
              <Stethoscope size={18} className="text-teal-600" /> Recent Checks
            </h4>
            <Link to="/symptoms" className="text-xs text-gray-500 hover:text-teal-600 font-medium">See All</Link>
          </div>
          <div className="space-y-3">
            {recentLogs && recentLogs.length > 0 ? (
              recentLogs.map(log => (
                <div key={log.id} className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-teal-100 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-gray-900 group-hover:text-teal-600 transition-colors">
                        {log.userInput.length > 40 ? log.userInput.substring(0, 40) + '...' : log.userInput}
                      </p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                        {new Date(log.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge className={`text-[10px] uppercase font-bold ${
                      log.urgency === 'critical' ? 'bg-red-50 text-red-600 border-red-100' :
                      log.urgency === 'high' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                      'bg-teal-50 text-teal-600 border-teal-100'
                    }`} variant="outline">
                      {log.urgency}
                    </Badge>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center bg-gray-50/50 rounded-3xl border border-dashed border-gray-200">
                <p className="text-sm text-gray-400">No recent activity</p>
              </div>
            )}
          </div>
        </section>

        {/* Medication Reminders (Offline Active) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-gray-800 tracking-tight flex items-center gap-2">
              <Zap size={18} className="text-amber-500 fill-amber-500" /> Daily Reminders
            </h4>
            <Button variant="ghost" size="sm" className="text-xs text-teal-600 font-bold uppercase tracking-widest">Manage</Button>
          </div>
          <div className="space-y-3">
            {medications && medications.length > 0 ? (
              medications.map(med => (
                <div key={med.id} className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                      <Activity size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{med.name}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{med.dosage} • {med.frequency}</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="h-8 rounded-lg border-gray-100 text-[10px] font-black uppercase tracking-widest">Taken</Button>
                </div>
              ))
            ) : (
              <div className="p-8 text-center bg-gray-50/50 rounded-3xl border border-dashed border-gray-200">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">No active reminders</p>
                <Button variant="link" className="text-teal-600 text-xs font-bold mt-1">Set medication plan</Button>
              </div>
            )}
          </div>
        </section>

        {/* Nearby Clinics */}
        <section className="space-y-4">
           <div className="flex items-center justify-between">
            <h4 className="font-bold text-gray-800 tracking-tight flex items-center gap-2">
              <MapPin size={18} className="text-teal-600" /> Nearest Aid
            </h4>
            <Link to="/clinics" className="text-xs text-gray-500 hover:text-teal-600 font-medium">Open Map</Link>
          </div>
          <div className="space-y-3">
            <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                <Siren size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-900">City General Hospital</p>
                <p className="text-xs text-gray-500">Emergency Care • 1.2 km away</p>
              </div>
              <Badge variant="outline" className="bg-green-50 text-green-600 border-green-100 text-[10px] uppercase font-bold">Open</Badge>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 opacity-70">
              <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center">
                <MapPin size={24} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-900">Unity Clinic</p>
                <p className="text-xs text-gray-500">General Care • 0.5 km away</p>
              </div>
              <Badge variant="outline" className="bg-gray-50 text-gray-500 border-gray-100 text-[10px] uppercase font-bold">Closed</Badge>
            </div>
          </div>
        </section>
      </div>

      {/* Emergency Quick Action */}
      <motion.div 
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="p-6 bg-red-600 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-red-200"
      >
        <div className="text-center md:text-left">
          <h4 className="text-xl font-bold flex items-center gap-2 justify-center md:justify-start">
            <AlertTriangle className="text-red-200" /> Need Help Fast?
          </h4>
          <p className="text-red-100 text-sm mt-1">One tap to access emergency contacts and life-saving instructions.</p>
        </div>
        <Link to="/emergency">
          <Button className="bg-white text-red-600 hover:bg-red-50 rounded-full font-bold px-8">
            Activate Emergency Mode
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
