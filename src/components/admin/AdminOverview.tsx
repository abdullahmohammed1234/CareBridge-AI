import React from 'react';
import { 
  Users, 
  MessageSquare, 
  Siren, 
  Hospital, 
  HeartPulse, 
  WifiOff 
} from 'lucide-react';
import { MetricsCard } from '@/src/components/admin/MetricsCard';
import { HealthTrendChart } from '@/src/components/admin/HealthTrendChart';
import { RegionalInsightsPanel } from '@/src/components/admin/RegionalInsightsPanel';
import { ClinicAnalyticsCard } from '@/src/components/admin/ClinicAnalyticsCard';
import { 
  MOCK_USAGE_METRICS, 
  MOCK_TRENDS, 
  MOCK_REGIONS, 
  MOCK_CLINICS 
} from '@/src/services/analyticsService';

const AdminOverview: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">System Global Status</h1>
        <p className="text-muted-foreground">Real-time health accessibility and platform performance analytics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <MetricsCard 
          title="Total Reach" 
          value={MOCK_USAGE_METRICS.activeUsers.toLocaleString()} 
          icon={Users}
          description="Unique beneficiaries served"
          trend={{ value: 12.5, isPositive: true }}
        />
        <MetricsCard 
          title="AI Consultations" 
          value={MOCK_USAGE_METRICS.aiInteractions.toLocaleString()} 
          icon={MessageSquare}
          description="Bridge health queries processed"
          trend={{ value: 45.2, isPositive: true }}
        />
        <MetricsCard 
          title="Critical Alerts" 
          value={MOCK_USAGE_METRICS.emergencyRequests.toLocaleString()} 
          icon={Siren}
          description="Emergency mode activations today"
          trend={{ value: 2.4, isPositive: false }}
        />
        <MetricsCard 
          title="Facility Searches" 
          value={MOCK_USAGE_METRICS.clinicSearches.toLocaleString()} 
          icon={Hospital}
          description="Locating nearby healthcare points"
        />
        <MetricsCard 
          title="Adherence Rate" 
          value={`${MOCK_USAGE_METRICS.medicationAdherence}%`} 
          icon={HeartPulse}
          description="Avg. patient medication compliance"
          trend={{ value: 3.1, isPositive: true }}
        />
        <MetricsCard 
          title="Offline Utility" 
          value={MOCK_USAGE_METRICS.offlineUsage.toLocaleString()} 
          icon={WifiOff}
          description="Sync operations in low-bandwidth zones"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <HealthTrendChart 
          title="Platform Population Growth" 
          description="Daily active users across all supported regions"
          data={MOCK_TRENDS}
          type="area"
          dataKey="users"
          categoryKey="date"
          color="#0ea5e9"
        />
        <HealthTrendChart 
          title="AI Engagement Trends" 
          description="Consultation volume leveraging the CareBridge LLM"
          data={MOCK_TRENDS}
          type="area"
          dataKey="aiVolume"
          categoryKey="date"
          color="#8b5cf6"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ClinicAnalyticsCard clinics={MOCK_CLINICS} />
        </div>
        <div>
          <RegionalInsightsPanel regions={MOCK_REGIONS} />
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
