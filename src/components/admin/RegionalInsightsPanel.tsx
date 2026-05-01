import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RegionData } from "@/src/services/analyticsService";
import { MapPin, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RegionalInsightsPanelProps {
  regions: RegionData[];
}

export const RegionalInsightsPanel: React.FC<RegionalInsightsPanelProps> = ({ regions }) => {
  return (
    <Card className="border-none shadow-lg bg-white/50 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          Healthcare Accessibility by Region
        </CardTitle>
        <CardDescription>
          Regional demand vs infrastructure indexing
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {regions.map((region) => (
          <div key={region.region} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium text-sm">{region.region}</span>
              <span className={cn(
                "text-xs px-2 py-0.5 rounded-full",
                region.accessibilityIndex < 40 ? "bg-rose-100 text-rose-700" : 
                region.accessibilityIndex > 70 ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
              )}>
                {region.accessibilityIndex < 40 ? "Underserved" : 
                 region.accessibilityIndex > 70 ? "Well-served" : "Moderate Access"}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1 space-y-1">
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>Accessibility Index</span>
                  <span>{region.accessibilityIndex}%</span>
                </div>
                <Progress value={region.accessibilityIndex} className="h-1.5" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>Demand Load</span>
                  <span>{region.demand}%</span>
                </div>
                <Progress value={region.demand} className="h-1.5 bg-gray-100" />
              </div>
            </div>
            <div className="flex items-center gap-4 mt-2 text-[10px] text-muted-foreground">
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                {region.hospitals} Facilities
              </div>
              {region.demand > 80 && (
                <div className="flex items-center gap-1 text-rose-500 font-medium">
                  <AlertCircle className="w-3 h-3" />
                  High Urgency
                </div>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
