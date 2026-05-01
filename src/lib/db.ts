import Dexie, { Table } from 'dexie';

export interface SymptomLog {
  id?: number;
  timestamp: number;
  userInput: string;
  aiResponse: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  language: string;
}

export interface Clinic {
  id?: string;
  name: string;
  type: 'hospital' | 'pharmacy' | 'clinic' | 'ER';
  distance: string;
  status: 'open' | 'closed';
  languages: string[];
  affordability: 1 | 2 | 3; // 1: low-cost, 3: expensive
  lat: number;
  lng: number;
}

export interface EmergencyContact {
  id?: string;
  name: string;
  number: string;
  relationship: string;
  isPrimary: boolean;
}

export interface SavedClinic extends Clinic {
  savedAt: number;
}

export interface FirstAidGuide {
  id: string;
  title: string;
  category: string;
  steps: string[];
  imagePrompt?: string;
}

export interface AIConversation {
  id: string;
  title: string;
  createdAt: number;
  lastUpdatedAt: number;
  language: string;
}

export interface AIMessage {
  id: string;
  conversationId: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: number;
  type?: 'text' | 'image' | 'analysis';
  metadata?: any;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  type: 'pill' | 'liquid' | 'injection' | 'inhaler' | 'other';
  frequency: 'daily' | 'weekly' | 'as_needed' | 'custom';
  frequencyInterval?: number; // e.g., every 8 hours
  frequencyDays?: string[]; // e.g., ["MON", "WED"]
  reminderTimes: string[]; // e.g., ["08:00", "20:00"]
  startDate: number;
  endDate?: number;
  stockRemaining: number;
  stockThreshold: number;
  refillDate?: number;
  instructions?: string;
  isActive: number; // 0 or 1
  userId: string;
  createdAt: number;
}

export interface MedicationLog {
  id: string;
  medicationId: string;
  scheduledTime: number;
  actualTime?: number;
  status: 'taken' | 'missed' | 'snoozed';
  notes?: string;
}

export interface RefillAlert {
  id: string;
  medicationId: string;
  alertType: 'low_stock' | 'refill_date';
  message: string;
  timestamp: number;
  isRead: boolean;
}

export interface OfflineAction {
  id?: string;
  type: 'message' | 'reminder' | 'clinic_save' | 'profile_update' | 'medication_add' | 'medication_log' | 'medication_update';
  payload: any;
  timestamp: number;
  retryCount: number;
  status: 'pending' | 'syncing' | 'failed';
}

export interface SyncEvent {
  id: string;
  type: string;
  timestamp: number;
  status: 'success' | 'failure';
  error?: string;
}

export class CareBridgeDB extends Dexie {
  symptomLogs!: Table<SymptomLog>;
  clinics!: Table<Clinic>;
  conversations!: Table<AIConversation>;
  messages!: Table<AIMessage>;
  emergencyContacts!: Table<EmergencyContact>;
  savedClinics!: Table<SavedClinic>;
  firstAidGuides!: Table<FirstAidGuide>;
  medications!: Table<Medication>;
  medicationLogs!: Table<MedicationLog>;
  refillAlerts!: Table<RefillAlert>;
  offlineQueue!: Table<OfflineAction>;
  syncEvents!: Table<SyncEvent>;
  accessibilitySettings!: Table<{ id: string; settings: any }>;

  constructor() {
    super('CareBridgeDB');
    this.version(7).stores({
      symptomLogs: '++id, timestamp, urgency',
      clinics: 'id, name, type',
      conversations: 'id, lastUpdatedAt, language',
      messages: 'id, conversationId, timestamp',
      emergencyContacts: 'id, name, isPrimary',
      savedClinics: 'id, name, type',
      firstAidGuides: 'id, title, category',
      medications: 'id, name, type, isActive',
      medicationLogs: 'id, medicationId, scheduledTime, status',
      refillAlerts: 'id, medicationId, isRead, timestamp',
      offlineQueue: 'id, type, status, timestamp',
      syncEvents: 'id, type, timestamp',
      accessibilitySettings: 'id'
    });
  }
}

export const db = new CareBridgeDB();

// Handle database opening errors globally
db.open().catch(err => {
  console.error("Failed to open CareBridgeDB:", err);
});
