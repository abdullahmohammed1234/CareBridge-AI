import React from 'react';
import { 
  FileText, 
  Download, 
  History, 
  CheckCircle2, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';
import { NGOReportGenerator } from '@/src/components/admin/NGOReportGenerator';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const NGOReporter: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">NGO Reporting Center</h1>
        <p className="text-muted-foreground">Certified data exports for humanitarian and government stakeholders.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <NGOReportGenerator />
        </div>
        
        <Card className="border-none shadow-lg bg-white/50 backdrop-blur-xl shrink-0">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              Compliance Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-emerald-50 border border-emerald-100">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <div className="text-xs">
                <p className="font-bold text-emerald-800">GDPR Compliant</p>
                <p className="text-emerald-600">Patient data fully anonymized.</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100">
              <CheckCircle2 className="w-5 h-5 text-blue-500" />
              <div className="text-xs">
                <p className="font-bold text-blue-800">UN SDG-3 Alignment</p>
                <p className="text-blue-600">Metrics mapped to global targets.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-lg bg-white/50 backdrop-blur-xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl flex items-center gap-2">
            <History className="w-5 h-5 text-primary" />
            Report History
          </CardTitle>
          <Button variant="outline" size="sm" className="rounded-xl">Clear Logs</Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/40 transition-all border-b border-gray-50 last:border-0 border-transparent">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">SDG-3 Impact Summary Q4_2025</h4>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Oct 12, 2025</span>
                      <span>14.5 MB</span>
                      <span className="text-emerald-600 font-medium">Verified</span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NGOReporter;
