import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClinicMetric } from "@/src/services/analyticsService";
import { Star, TrendingUp, Search, Map } from 'lucide-react';

interface ClinicAnalyticsCardProps {
  clinics: ClinicMetric[];
}

export const ClinicAnalyticsCard: React.FC<ClinicAnalyticsCardProps> = ({ clinics }) => {
  return (
    <Card className="border-none shadow-lg bg-white/50 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Facility Engagement Trends
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {clinics.map((clinic) => (
            <div 
              key={clinic.id} 
              className="p-4 rounded-xl border bg-white/30 flex items-center justify-between group transition-all hover:bg-white/50"
            >
              <div className="space-y-1">
                <h4 className="font-semibold text-sm">{clinic.name}</h4>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Map className="w-3 h-3" />
                    {clinic.region}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    {clinic.rating}
                  </span>
                </div>
              </div>
              <div className="text-right space-y-1">
                <div className="flex items-center gap-1.5 justify-end">
                  <Search className="w-3 h-3 text-primary" />
                  <span className="text-sm font-bold">{clinic.searches.toLocaleString()}</span>
                </div>
                <p className="text-[10px] text-muted-foreground uppercase font-medium">Monthly Searches</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
