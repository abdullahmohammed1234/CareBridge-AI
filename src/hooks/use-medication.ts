import { useLiveQuery } from 'dexie-react-hooks';
import { db, Medication, MedicationLog, RefillAlert } from '../lib/db';
import { nanoid } from 'nanoid';
import { startOfDay, endOfDay, addDays, format, parse, isAfter } from 'date-fns';

export function useMedications() {
  const medications = useLiveQuery(() => db.medications.toArray()) || [];
  const logs = useLiveQuery(() => db.medicationLogs.toArray()) || [];
  const refillAlerts = useLiveQuery(() => db.refillAlerts.where('isRead').equals(0).toArray()) || [];

  const addMedication = async (medData: Omit<Medication, 'id' | 'createdAt' | 'isActive'>) => {
    const id = nanoid();
    const newMed: Medication = {
      ...medData,
      id,
      createdAt: Date.now(),
      isActive: 1
    };
    await db.medications.add(newMed);
    return id;
  };

  const updateMedication = async (id: string, updates: Partial<Medication>) => {
    await db.medications.update(id, updates);
  };

  const logDose = async (medId: string, scheduledTime: number, status: MedicationLog['status'], notes?: string) => {
    const id = nanoid();
    const log: MedicationLog = {
      id,
      medicationId: medId,
      scheduledTime,
      actualTime: Date.now(),
      status,
      notes
    };
    await db.medicationLogs.add(log);

    // If taken, reduce stock
    if (status === 'taken') {
      const med = await db.medications.get(medId);
      if (med) {
        const newStock = Math.max(0, med.stockRemaining - 1);
        await db.medications.update(medId, { stockRemaining: newStock });

        // Check if low stock alert is needed
        if (newStock <= med.stockThreshold) {
          const alertId = nanoid();
          const alert: RefillAlert = {
            id: alertId,
            medicationId: medId,
            alertType: 'low_stock',
            message: `Low stock alert for ${med.name}. Only ${newStock} units left.`,
            timestamp: Date.now(),
            isRead: false
          };
          await db.refillAlerts.add(alert);
        }
      }
    }
  };

  const getTodaySchedule = () => {
    const today = new Date();
    const schedule: { med: Medication; time: number; status?: MedicationLog['status'] }[] = [];

    medications.forEach(med => {
      if (med.isActive === 0) return;
      
      med.reminderTimes.forEach(timeStr => {
        const [hours, minutes] = timeStr.split(':').map(Number);
        const scheduledDate = new Date(today);
        scheduledDate.setHours(hours, minutes, 0, 0);
        
        const scheduledTime = scheduledDate.getTime();
        
        // Find if already logged
        const existingLog = logs.find(l => 
          l.medicationId === med.id && 
          l.scheduledTime === scheduledTime
        );

        schedule.push({
          med,
          time: scheduledTime,
          status: existingLog?.status
        });
      });
    });

    return schedule.sort((a, b) => a.time - b.time);
  };

  const getAdherenceStats = (days: number = 7) => {
    const end = endOfDay(new Date()).getTime();
    const start = startOfDay(addDays(new Date(), -(days - 1))).getTime();

    const relevantLogs = logs.filter(l => l.scheduledTime >= start && l.scheduledTime <= end);
    const takenCount = relevantLogs.filter(l => l.status === 'taken').length;
    const totalCount = relevantLogs.length || 1; // avoid division by zero

    return {
      percentage: Math.round((takenCount / totalCount) * 100),
      taken: takenCount,
      missed: relevantLogs.filter(l => l.status === 'missed').length,
      total: totalCount
    };
  };

  return {
    medications,
    logs,
    refillAlerts,
    addMedication,
    updateMedication,
    logDose,
    getTodaySchedule,
    getAdherenceStats
  };
}
