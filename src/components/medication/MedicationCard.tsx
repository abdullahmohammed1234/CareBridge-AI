import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Medication } from '../../lib/db';
import { Pill, Droplet, Syringe, Wind, Info, AlertCircle, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';

interface MedicationCardProps {
  medication: Medication;
  onEdit?: (med: Medication) => void;
}

export const MedicationCard: React.FC<MedicationCardProps> = ({ medication, onEdit }) => {
  const stockPercentage = (medication.stockRemaining / medication.stockThreshold) * 50; // Simple calc
  const isLowStock = medication.stockRemaining <= medication.stockThreshold;

  const getIcon = () => {
    switch (medication.type) {
      case 'pill': return <Pill className="w-5 h-5" />;
      case 'liquid': return <Droplet className="w-5 h-5" />;
      case 'injection': return <Syringe className="w-5 h-5" />;
      case 'inhaler': return <Wind className="w-5 h-5" />;
      default: return <Pill className="w-5 h-5" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden border-teal-100 hover:border-teal-300 transition-colors">
        <CardHeader className="pb-3 px-4">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-teal-50 text-teal-600">
                {getIcon()}
              </div>
              <div>
                <CardTitle className="text-lg font-semibold text-slate-800">{medication.name}</CardTitle>
                <CardDescription className="text-slate-500 font-medium">
                  {medication.dosage} • {medication.frequency}
                </CardDescription>
              </div>
            </div>
            <Badge variant={medication.isActive ? "secondary" : "outline"} className={medication.isActive ? "bg-emerald-50 text-emerald-700 border-emerald-100" : ""}>
              {medication.isActive ? "Active" : "Paused"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {medication.reminderTimes.map(time => (
                <Badge key={time} variant="outline" className="flex items-center gap-1 font-mono py-1 px-2 border-slate-200">
                  <Clock className="w-3 h-3" />
                  {time}
                </Badge>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-500 flex items-center gap-1">
                  Stock Level
                  {isLowStock && <AlertCircle className="w-3 h-3 text-amber-500" />}
                </span>
                <span className={isLowStock ? "text-amber-600 font-bold" : "text-slate-700"}>
                  {medication.stockRemaining} units
                </span>
              </div>
              <Progress 
                value={Math.min(100, (medication.stockRemaining / (medication.stockThreshold * 3)) * 100)} 
                className={`h-1.5 ${isLowStock ? '[&>div]:bg-amber-400' : '[&>div]:bg-teal-500'}`} 
              />
            </div>

            {medication.instructions && (
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                <p className="text-xs text-slate-600 flex gap-2">
                  <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  {medication.instructions}
                </p>
              </div>
            )}

            <Button 
              variant="outline" 
              size="sm" 
              className="w-full text-xs font-medium hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 transition-all"
              onClick={() => onEdit?.(medication)}
            >
              Manage Medication
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
