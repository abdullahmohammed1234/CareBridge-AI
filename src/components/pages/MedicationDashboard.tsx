import React, { useState } from 'react';
import { useMedications } from '../../hooks/use-medication';
import { MedicationTimeline } from '../medication/MedicationTimeline';
import { AdherenceAnalytics } from '../medication/AdherenceAnalytics';
import { MedicationCard } from '../medication/MedicationCard';
import { MedicationInsightsPanel } from '../medication/MedicationInsightsPanel';
import { AddMedicationDialog } from '../medication/AddMedicationDialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Pill, 
  Calendar, 
  Activity, 
  Bell, 
  Search, 
  Plus, 
  ChevronRight, 
  Clock,
  LayoutDashboard
} from 'lucide-react';
import { motion } from 'motion/react';
import { Medication } from '../../lib/db';

export const MedicationDashboard: React.FC = () => {
  const { medications, refillAlerts } = useMedications();
  const [selectedMed, setSelectedMed] = useState<Medication | null>(null);

  const activeMeds = medications.filter(m => m.isActive);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 lg:pb-12">
      {/* Header Area */}
      <header className="bg-white border-b border-slate-100 px-6 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              Medication & Adherence
              <div className="bg-teal-50 px-3 py-1 rounded-full text-teal-600 text-xs font-bold border border-teal-100 flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse" />
                Live Tracking
              </div>
            </h1>
            <p className="text-slate-500 font-medium max-w-md">
              Manage your daily prescriptions, track your progress, and receive AI-powered healthcare guidance.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Bell className="w-6 h-6 text-slate-400 cursor-pointer hover:text-teal-600 transition-colors" />
              {refillAlerts.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                  {refillAlerts.length}
                </span>
              )}
            </div>
            <AddMedicationDialog />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Column (2/3) */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Quick Stats / Today's Look */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card 
                title="Today's Doses" 
                icon={<Clock className="w-5 h-5 text-indigo-500" />}
                content={<MedicationTimeline />}
              />
              <div className="space-y-6">
                <AdherenceAnalytics />
                {refillAlerts.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-5 rounded-2xl bg-amber-50 border border-amber-200 shadow-sm"
                  >
                    <h3 className="text-amber-800 font-bold flex items-center gap-2 mb-2">
                       <Bell className="w-4 h-4" />
                       Refill Required
                    </h3>
                    <div className="space-y-2">
                      {refillAlerts.slice(0, 2).map((alert) => (
                        <div key={alert.id} className="text-sm text-amber-700 flex items-center justify-between">
                          <span>{alert.message}</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* My Medications List */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <Pill className="w-6 h-6 text-teal-600" />
                  My Medications
                </h2>
                <div className="flex items-center gap-2 text-slate-400 bg-white px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
                  <Search className="w-4 h-4" />
                  <input 
                    placeholder="Search meds..." 
                    className="bg-transparent border-none outline-none text-sm w-32 focus:w-48 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeMeds.length === 0 ? (
                  <div className="col-span-2 py-12 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
                    <p className="text-slate-400 font-medium">No active medications found.</p>
                    <p className="text-sm text-slate-300">Click "Add Medication" to get started.</p>
                  </div>
                ) : (
                  activeMeds.map(med => (
                    <div key={med.id} onClick={() => setSelectedMed(med)} className="cursor-pointer">
                      <MedicationCard 
                        medication={med} 
                        onEdit={setSelectedMed}
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Sidebar Column (1/3) */}
          <div className="space-y-8">
            <div className="sticky top-10">
              <MedicationInsightsPanel medication={selectedMed} />
              
              <div className="mt-8 p-6 bg-slate-900 rounded-3xl text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Activity className="w-24 h-24" />
                </div>
                <h4 className="text-lg font-bold mb-2">Health Tip</h4>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Setting a secondary reminder for chronic medications can improve long-term adherence by up to 30%.
                </p>
                <div className="flex items-center gap-2 text-teal-400 text-sm font-bold bg-white/5 py-2 px-4 rounded-full w-fit">
                  <Activity className="w-4 h-4" />
                   SDG 3: Good Health & Well-being
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

const Card = ({ title, icon, content }: { title: string; icon: React.ReactNode; content: React.ReactNode }) => (
  <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
    <div className="flex items-center gap-2 mb-6">
      {icon}
      <h3 className="text-lg font-bold text-slate-800">{title}</h3>
    </div>
    {content}
  </div>
);
