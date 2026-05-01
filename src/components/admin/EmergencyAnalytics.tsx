import React from 'react';
import { 
  Siren, 
  Clock, 
  MapPin, 
  PhoneCall, 
  BookOpen, 
  TrendingUp,
  ShieldAlert
} from 'lucide-react';
import { MetricsCard } from '@/src/components/admin/MetricsCard';
import { HealthTrendChart } from '@/src/components/admin/HealthTrendChart';
import { MOCK_TRENDS } from '@/src/services/analyticsService';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const EmergencyAnalytics: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-rose-600 flex items-center gap-3">
          <ShieldAlert className="w-10 h-10" />
          Emergency Response HQ
        </h1>
        <p className="text-muted-foreground">Critical incident metrics, first aid guide engagement, and regional hotspots.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricsCard 
          title="Avg. Response Time" 
          value="8.4 min" 
          icon={Clock}
          description="From alert to first responder contact"
          trend={{ value: 1.2, isPositive: true }}
          className="border-l-4 border-rose-500"
        />
        <MetricsCard 
          title="Incident Cluster" 
          value="East Port" 
          icon={MapPin}
          description="Regional hotspot identified"
        />
        <MetricsCard 
          title="Helpline Volume" 
          value="1,240" 
          icon={PhoneCall}
          description="Assisted first responder calls"
        />
        <MetricsCard 
          title="Guides Accessed" 
          value="45,800" 
          icon={BookOpen}
          description="Total first aid module views"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <HealthTrendChart 
          title="Daily Critical Incidents" 
          description="24-hour snapshot of emergency mode engagement"
          data={MOCK_TRENDS}
          type="area"
          dataKey="emergencies"
          categoryKey="date"
          color="#f43f5e"
        />
        
        <Card className="border-none shadow-lg bg-white/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-rose-500" />
              Most Accessed Crisis Guides
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Severe Bleeding (IVR Step-by-Step)</span>
                <span className="text-muted-foreground font-bold">12,400 views</span>
              </div>
              <Progress value={85} className="h-2 bg-rose-100" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Choking / Heimlich Maneuver</span>
                <span className="text-muted-foreground font-bold">9,800 views</span>
              </div>
              <Progress value={65} className="h-2 bg-rose-100" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Heat Stroke / Dehydration</span>
                <span className="text-muted-foreground font-bold">7,200 views</span>
              </div>
              <Progress value={45} className="h-2 bg-rose-100" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Allergic Reaction / Anaphylaxis</span>
                <span className="text-muted-foreground font-bold">4,100 views</span>
              </div>
              <Progress value={25} className="h-2 bg-rose-100" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EmergencyAnalytics;
