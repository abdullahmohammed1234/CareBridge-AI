import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Pill, Clock, AlertCircle, Camera, Sparkles } from 'lucide-react';
import { useMedications } from '../../hooks/use-medication';
import { toast } from 'sonner';
import { CameraUploadCard } from '@/src/components/mobile/CameraUploadCard';

export const AddMedicationDialog: React.FC = () => {
  const { addMedication } = useMedications();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    type: 'pill' as any,
    frequency: 'daily' as any,
    reminderTimes: ['08:00'],
    stockRemaining: 30,
    stockThreshold: 5,
    instructions: '',
    userId: 'current-user', // In a real app, from auth
  });

  const handleCapture = (uri: string) => {
    setIsScanning(false);
    toast.info("Analyzing prescription data...", {
      icon: <Sparkles className="animate-pulse text-teal-500" />
    });
    
    // Simulate AI extraction
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        name: "Paracetamol",
        dosage: "500g",
        instructions: "Take as needed for pain. Not more than 4g daily."
      }));
      toast.success("Prescription data extracted!");
    }, 1500);
  };

  const handleAddTime = () => {
    setFormData(prev => ({
      ...prev,
      reminderTimes: [...prev.reminderTimes, '20:00']
    }));
  };

  const handleRemoveTime = (index: number) => {
    setFormData(prev => ({
      ...prev,
      reminderTimes: prev.reminderTimes.filter((_, i) => i !== index)
    }));
  };

  const handleTimeChange = (index: number, val: string) => {
    const newTimes = [...formData.reminderTimes];
    newTimes[index] = val;
    setFormData(prev => ({ ...prev, reminderTimes: newTimes }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.dosage) {
      toast.error("Please fill in the required fields");
      return;
    }

    setLoading(true);
    try {
      await addMedication({
        ...formData,
        startDate: Date.now(),
        stockRemaining: Number(formData.stockRemaining),
        stockThreshold: Number(formData.stockThreshold),
      });
      toast.success("Medication added successfully");
      setOpen(false);
      // Reset form
      setFormData({
        name: '',
        dosage: '',
        type: 'pill',
        frequency: 'daily',
        reminderTimes: ['08:00'],
        stockRemaining: 30,
        stockThreshold: 5,
        instructions: '',
        userId: 'current-user',
      });
    } catch (err) {
      toast.error("Failed to add medication");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button
            type="button"
            className="flex items-center justify-center bg-teal-600 hover:bg-teal-700 text-white gap-2 shadow-lg shadow-teal-600/20 px-4 py-2 rounded-md font-medium text-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Medication
          </button>
        }
      />
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <Pill className="w-5 h-5 text-teal-600" />
            Add New Medication
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          {isScanning ? (
            <div className="space-y-4">
               <CameraUploadCard 
                onCapture={handleCapture}
                title="Scan Prescription"
                description="Align the prescription label within the frame."
               />
               <Button 
                variant="ghost" 
                className="w-full text-slate-500 font-bold"
                onClick={() => setIsScanning(false)}
              >
                Back to Manual Entry
              </Button>
            </div>
          ) : (
            <>
              <div className="bg-teal-50 border border-teal-100 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-teal-800 text-sm">Quick Entry</h4>
                  <p className="text-[10px] text-teal-600 font-medium">Scan your bottle to auto-fill fields</p>
                </div>
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => setIsScanning(true)}
                  className="h-10 border-teal-200 bg-white hover:bg-teal-50 text-teal-700 font-bold text-xs gap-2 rounded-xl px-4"
                >
                  <Camera size={14} /> Scan Label
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2">
              <Label htmlFor="name" className="text-xs font-bold uppercase text-slate-500">Medication Name*</Label>
              <Input 
                id="name" 
                placeholder="e.g., Amoxicillin" 
                value={formData.name}
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="border-slate-200 focus:border-teal-500 focus:ring-teal-500"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="dosage" className="text-xs font-bold uppercase text-slate-500">Dosage*</Label>
              <Input 
                id="dosage" 
                placeholder="e.g., 500mg" 
                value={formData.dosage}
                onChange={e => setFormData(prev => ({ ...prev, dosage: e.target.value }))}
                className="border-slate-200 focus:border-teal-500 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type" className="text-xs font-bold uppercase text-slate-500">Type</Label>
              <Select value={formData.type} onValueChange={v => setFormData(prev => ({ ...prev, type: v }))}>
                <SelectTrigger className="border-slate-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pill">Pill/Tablet</SelectItem>
                  <SelectItem value="liquid">Liquid</SelectItem>
                  <SelectItem value="injection">Injection</SelectItem>
                  <SelectItem value="inhaler">Inhaler</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
             <div className="flex justify-between items-center">
              <Label className="text-xs font-bold uppercase text-slate-500 flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-600" />
                Reminder Times
              </Label>
              <Button type="button" variant="ghost" size="sm" onClick={handleAddTime} className="text-teal-600 h-7 text-xs">
                + Add Time
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.reminderTimes.map((time, idx) => (
                <div key={idx} className="flex items-center gap-1 bg-white p-1 pr-2 rounded-lg border border-slate-200">
                  <Input 
                    type="time" 
                    value={time} 
                    onChange={e => handleTimeChange(idx, e.target.value)}
                    className="border-none h-7 w-24 p-0 px-2 text-xs focus-visible:ring-0"
                  />
                  {formData.reminderTimes.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => handleRemoveTime(idx)}
                      className="text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 rotate-45" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
              <Label htmlFor="stock" className="text-xs font-bold uppercase text-slate-500">Current Stock</Label>
              <Input 
                id="stock" 
                type="number"
                value={formData.stockRemaining}
                onChange={e => setFormData(prev => ({ ...prev, stockRemaining: Number(e.target.value) }))}
                className="border-slate-200"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="threshold" className="text-xs font-bold uppercase text-slate-500">Alert Below</Label>
              <Input 
                id="threshold" 
                type="number"
                value={formData.stockThreshold}
                onChange={e => setFormData(prev => ({ ...prev, stockThreshold: Number(e.target.value) }))}
                className="border-slate-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="instructions" className="text-xs font-bold uppercase text-slate-500">Instructions</Label>
            <Textarea 
              id="instructions" 
              placeholder="e.g., Take with food, avoid alcohol" 
              value={formData.instructions}
              onChange={e => setFormData(prev => ({ ...prev, instructions: e.target.value }))}
              className="resize-none border-slate-200 min-h-[80px]"
            />
          </div>

          <DialogFooter>
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-6 rounded-xl font-bold"
            >
              {loading ? "Adding..." : "Confirm & Schedule"}
            </Button>
          </DialogFooter>
        </>
      )}
    </form>
      </DialogContent>
    </Dialog>
  );
};
