export interface UsageMetrics {
  activeUsers: number;
  aiInteractions: number;
  emergencyRequests: number;
  clinicSearches: number;
  medicationAdherence: number;
  offlineUsage: number;
}

export interface TrendData {
  date: string;
  users: number;
  emergencies: number;
  aiVolume: number;
}

export interface SymptomTrend {
  symptom: string;
  count: number;
  growth: number;
}

export interface RegionData {
  region: string;
  accessibilityIndex: number;
  demand: number;
  hospitals: number;
}

export interface ClinicMetric {
  id: string;
  name: string;
  searches: number;
  rating: number;
  region: string;
}

export const MOCK_USAGE_METRICS: UsageMetrics = {
  activeUsers: 14520,
  aiInteractions: 89400,
  emergencyRequests: 245,
  clinicSearches: 12300,
  medicationAdherence: 84, // percentage
  offlineUsage: 3200
};

export const MOCK_TRENDS: TrendData[] = [
  { date: '2026-04-24', users: 12000, emergencies: 20, aiVolume: 7500 },
  { date: '2026-04-25', users: 12500, emergencies: 18, aiVolume: 8200 },
  { date: '2026-04-26', users: 13200, emergencies: 25, aiVolume: 8900 },
  { date: '2026-04-27', users: 12800, emergencies: 22, aiVolume: 8100 },
  { date: '2026-04-28', users: 13800, emergencies: 30, aiVolume: 9400 },
  { date: '2026-04-29', users: 14200, emergencies: 28, aiVolume: 9800 },
  { date: '2026-04-30', users: 14520, emergencies: 35, aiVolume: 10200 },
];

export const MOCK_SYMPTOMS: SymptomTrend[] = [
  { symptom: 'Respiratory Distress', count: 120, growth: 12 },
  { symptom: 'Fever', count: 450, growth: 5 },
  { symptom: 'Dehydration', count: 85, growth: -3 },
  { symptom: 'Injury/Trauma', count: 65, growth: 8 },
  { symptom: 'Skin Infection', count: 180, growth: 2 },
];

export const MOCK_REGIONS: RegionData[] = [
  { region: 'Northern Rural', accessibilityIndex: 45, demand: 85, hospitals: 12 },
  { region: 'Central Urban', accessibilityIndex: 88, demand: 60, hospitals: 45 },
  { region: 'Eastern Highlands', accessibilityIndex: 32, demand: 92, hospitals: 8 },
  { region: 'Coastal Sector', accessibilityIndex: 72, demand: 45, hospitals: 28 },
];

export const MOCK_CLINICS: ClinicMetric[] = [
  { id: '1', name: 'Valley General Clinic', searches: 2400, rating: 4.8, region: 'Central Urban' },
  { id: '2', name: 'Highland Outreach Center', searches: 1800, rating: 4.5, region: 'Eastern Highlands' },
  { id: '3', name: 'Coastal Health Hub', searches: 1200, rating: 4.2, region: 'Coastal Sector' },
  { id: '4', name: 'Sunrise Mobile Clinic', searches: 3100, rating: 4.9, region: 'Northern Rural' },
];
