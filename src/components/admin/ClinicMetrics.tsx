import React from 'react';
import { 
  Hospital, 
  Users, 
  Star, 
  MapPin, 
  TrendingUp,
  Search,
  MessageSquareHeart
} from 'lucide-react';
import { MetricsCard } from '@/src/components/admin/MetricsCard';
import { ClinicAnalyticsCard } from '@/src/components/admin/ClinicAnalyticsCard';
import { MOCK_CLINICS } from '@/src/services/analyticsService';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const ClinicMetrics: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Facility Engagement Metrics</h1>
        <p className="text-muted-foreground">Monitoring clinic popularity, patient sentiment, and service demand.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricsCard 
          title="Affiliated Clinics" 
          value="1,240" 
          icon={Hospital}
          description="Verified healthcare facilities"
        />
        <MetricsCard 
          title="Patient Satisfaction" 
          value="4.7" 
          icon={MessageSquareHeart}
          description="Avg. post-visit check-in score"
          trend={{ value: 0.5, isPositive: true }}
        />
        <MetricsCard 
          title="Active Capacity" 
          value="82%" 
          icon={Users}
          description="Avg. system-wide load"
        />
        <MetricsCard 
          title="Search Volume" 
          value="842K" 
          icon={Search}
          description="Facility queries last month"
          trend={{ value: 18, isPositive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ClinicAnalyticsCard clinics={MOCK_CLINICS} />
        </div>
        
        <Card className="border-none shadow-lg bg-white/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Demand by Service
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Maternal Health</span>
                <span className="text-muted-foreground font-bold">34% of searches</span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '34%' }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Infectious Disease</span>
                <span className="text-muted-foreground font-bold">28% of searches</span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '28%' }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Wound Care / Trauma</span>
                <span className="text-muted-foreground font-bold">22% of searches</span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '22%' }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Mental Health Support</span>
                <span className="text-muted-foreground font-bold">16% of searches</span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '16%' }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ClinicMetrics;
