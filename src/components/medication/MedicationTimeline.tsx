import React from 'react';
import { useMedications } from '../../hooks/use-medication';
import { format, isBefore } from 'date-fns';
import { Check, X, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { haptics } from '@/src/lib/haptics';

export const MedicationTimeline: React.FC = () => {
  const { getTodaySchedule, logDose } = useMedications();
  const schedule = getTodaySchedule();
  const now = new Date().getTime();

  const handleAction = async (medId: string, time: number, status: 'taken' | 'missed') => {
    try {
      if (status === 'taken') haptics.success();
      else haptics.medium();
      
      await logDose(medId, time, status);
      toast.success(`Dose marked as ${status}`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update medication log");
    }
  };

  return (
    <div className="relative pl-8 space-y-6">
      {/* Vertical line mapping */}
      <div className="absolute left-[1.15rem] top-2 bottom-2 w-0.5 bg-slate-100" />

      {schedule.length === 0 && (
        <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
          <Clock className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="text-slate-500 text-sm">No medications scheduled for today</p>
        </div>
      )}

      <AnimatePresence mode="popLayout">
        {schedule.map((item, index) => {
          const isOverdue = isBefore(item.time, now) && !item.status;
          const isPending = !isBefore(item.time, now) && !item.status;
          
          return (
            <motion.div 
              key={`${item.med.id}-${item.time}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05 }}
              className="relative"
            >
              <div className={`absolute -left-[1.75rem] w-4 h-4 rounded-full border-2 bg-white z-10 top-1.5 transition-colors duration-300 ${
                item.status === 'taken' ? 'border-emerald-500 bg-emerald-500' : 
                item.status === 'missed' ? 'border-rose-500 bg-rose-500' :
                isOverdue ? 'border-amber-500' : 'border-slate-200'
              }`} />

              <div className={`p-4 rounded-xl border transition-all duration-300 ${
                item.status === 'taken' ? 'bg-emerald-50/30 border-emerald-100/50 opacity-75' :
                item.status === 'missed' ? 'bg-rose-50/30 border-rose-100/50 opacity-75' :
                isOverdue ? 'bg-amber-50/50 border-amber-200 shadow-sm' :
                'bg-white border-slate-100 shadow-sm'
              }`}>
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                       <span className="text-sm font-mono font-semibold text-slate-500">
                        {format(item.time, 'HH:mm')}
                      </span>
                      {isOverdue && (
                        <Badge variant="outline" className="text-[10px] py-0 px-1 border-amber-200 text-amber-700 bg-amber-50">
                          Overdue
                        </Badge>
                      )}
                    </div>
                    <p className={`font-semibold text-slate-800 ${item.status ? 'line-through' : ''}`}>
                      {item.med.name}
                    </p>
                    <p className="text-xs text-slate-500">{item.med.dosage} • {item.med.instructions || 'Standard dose'}</p>
                  </div>

                  <div className="flex gap-2">
                    {!item.status ? (
                      <>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="h-8 w-8 p-0 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-full"
                          onClick={() => handleAction(item.med.id, item.time, 'missed')}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-8 px-3 gap-1.5 text-xs font-semibold border-teal-200 text-teal-700 hover:bg-teal-50 rounded-full"
                          onClick={() => handleAction(item.med.id, item.time, 'taken')}
                        >
                          <Check className="w-4 h-4" />
                          Take
                        </Button>
                      </>
                    ) : (
                      <Badge 
                        variant="secondary" 
                        className={`capitalize font-medium ${
                          item.status === 'taken' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {item.status}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
