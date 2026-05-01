import { Clinic, db } from '@/src/lib/db';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Globe, 
  ChevronRight, 
  Heart,
  ExternalLink,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { useState } from 'react';
import { haptics } from '@/src/lib/haptics';

interface ClinicCardProps {
  clinic: Clinic;
  isSelected?: boolean;
  onSelect?: (id: string) => void;
  isSaved?: boolean;
}

export default function ClinicCard({ clinic, isSelected, onSelect, isSaved: initialIsSaved }: ClinicCardProps) {
  const [isSaved, setIsSaved] = useState(initialIsSaved);

  const toggleSave = async (e: React.MouseEvent) => {
    e.stopPropagation();
    haptics.medium();
    try {
      if (isSaved) {
        await db.savedClinics.delete(clinic.id!);
        setIsSaved(false);
        toast.success('Removed from offline access');
      } else {
        await db.savedClinics.put({ ...clinic, savedAt: Date.now() });
        setIsSaved(true);
        toast.success('Saved for offline access');
      }
    } catch (err) {
      toast.error('Failed to save clinic');
    }
  };

  const handleSelect = () => {
    haptics.light();
    onSelect?.(clinic.id!);
  };

  return (
    <motion.div
      layout
      onClick={handleSelect}
      className={`p-5 rounded-3xl border transition-all cursor-pointer group relative overflow-hidden ${
        isSelected 
          ? 'bg-teal-50 border-teal-200 shadow-teal-100 shadow-lg' 
          : 'bg-white border-gray-100 shadow-sm hover:border-teal-200 hover:shadow-md'
      }`}
    >
      {clinic.type === 'ER' && (
        <div className="absolute top-0 right-0 p-2">
            <Badge className="bg-red-500 text-white border-none text-[8px] px-2 py-0.5">EMERGENCY</Badge>
        </div>
      )}

      <div className="flex gap-4">
        <div className={`w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center transition-colors ${
          clinic.type === 'hospital' ? 'bg-red-50 text-red-600' :
          clinic.type === 'pharmacy' ? 'bg-blue-50 text-blue-600' :
          clinic.type === 'ER' ? 'bg-orange-50 text-orange-600' :
          'bg-teal-50 text-teal-600'
        }`}>
            {clinic.type === 'hospital' ? <ShieldCheck size={28} /> : 
             clinic.type === 'pharmacy' ? <Zap size={28} /> : 
             clinic.type === 'ER' ? <ShieldCheck size={28} /> : <Zap size={28} />}
        </div>

        <div className="flex-1 space-y-1">
          <div className="flex justify-between items-start">
            <h4 className="font-bold text-gray-900 leading-tight group-hover:text-teal-600 transition-colors uppercase tracking-tight pr-4">
              {clinic.name}
            </h4>
            <Button 
                variant="ghost" 
                size="icon" 
                onClick={toggleSave}
                className={`rounded-full h-8 w-8 ${isSaved ? 'text-rose-500' : 'text-gray-400'}`}
            >
                <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
            </Button>
          </div>
          
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <MapPin size={12} className="text-teal-500" />
            <span className="truncate">{clinic.distance} away</span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-xl">
            <Clock size={12} className="text-gray-400" />
            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter truncate">{clinic.status}</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-xl">
            <Globe size={12} className="text-gray-400" />
            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter truncate">{clinic.languages[0]} +{clinic.languages.length - 1}</span>
        </div>
      </div>

      {isSelected && (
        <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 pt-4 border-t border-teal-100 flex gap-2"
        >
            <Button size="sm" className="flex-1 rounded-xl bg-teal-600 hover:bg-teal-700 text-[10px] uppercase font-bold h-9">
                <ExternalLink size={14} className="mr-2" /> Directions
            </Button>
            <Button size="sm" variant="outline" className="flex-1 rounded-xl border-teal-200 text-teal-600 text-[10px] uppercase font-bold h-9">
                <Phone size={14} className="mr-2" /> Call
            </Button>
        </motion.div>
      )}

      <div className="absolute bottom-4 right-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronRight size={20} />
      </div>
    </motion.div>
  );
}
