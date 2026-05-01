import React from 'react';
import { 
  BarChart3, 
  Map as MapIcon, 
  AlertTriangle, 
  Globe, 
  Languages, 
  Activity 
} from 'lucide-react';
import { HealthTrendChart } from '@/src/components/admin/HealthTrendChart';
import { RegionalInsightsPanel } from '@/src/components/admin/RegionalInsightsPanel';
import { MetricsCard } from '@/src/components/admin/MetricsCard';
import { MOCK_SYMPTOMS, MOCK_REGIONS } from '@/src/services/analyticsService';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PublicHealthInsights: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Public Health Intelligence</h1>
        <p className="text-muted-foreground">Aggregated symptom trends and healthcare accessibility mapping.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard 
          title="Top Symptom" 
          value={MOCK_SYMPTOMS[1].symptom} 
          icon={Activity}
          description={`${MOCK_SYMPTOMS[1].count} reports this week`}
        />
        <MetricsCard 
          title="Critical Region" 
          value={MOCK_REGIONS[2].region} 
          icon={AlertTriangle}
          description="Awaiting infrastructure boost"
        />
        <MetricsCard 
          title="Active Languages" 
          value="12" 
          icon={Languages}
          description="Bridge translation active"
        />
        <MetricsCard 
          title="Satellite Nodes" 
          value="450+" 
          icon={Globe}
          description="Distributed edge network"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <HealthTrendChart 
          title="Regional Symptom Prevalence" 
          description="Breakdown of the most reported health issues (Anonymized)"
          data={MOCK_SYMPTOMS}
          type="bar"
          dataKey="count"
          categoryKey="symptom"
          color="#f43f5e"
        />
        
        <Card className="border-none shadow-lg bg-white/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapIcon className="w-5 h-5 text-primary" />
              Interactive Regional Heatmap
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[350px] flex items-center justify-center bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
            <div className="text-center space-y-4">
              <div className="p-4 bg-white rounded-full shadow-sm inline-block">
                <MapIcon className="w-12 h-12 text-primary/40" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-lg">Geospatial Overlay Active</p>
                <p className="text-sm text-muted-foreground">Map rendering clusters based on real-time API feedback.</p>
              </div>
              <div className="flex gap-2 justify-center">
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100">Low Risk</Badge>
                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-100">Medium Demand</Badge>
                <Badge variant="outline" className="bg-rose-50 text-rose-700 border-rose-100">High Priority</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <RegionalInsightsPanel regions={MOCK_REGIONS} />
    </div>
  );
};

export default PublicHealthInsights;
