import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Download, CheckCircle, Loader2 } from 'lucide-react';
import { toast } from "sonner";
import { motion, AnimatePresence } from 'motion/react';

export const NGOReportGenerator: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastGenerated, setLastGenerated] = useState<string | null>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate generation time
    setTimeout(() => {
      setIsGenerating(false);
      setLastGenerated(new Date().toLocaleString());
      toast.success("Health Impact Report Generated Successfully");
    }, 2000);
  };

  return (
    <Card className="border-none shadow-lg bg-white/50 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          SDG & Impact Reporting
        </CardTitle>
        <CardDescription>
          Generate clinical health outcomes and NGO-standardized reports
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase text-muted-foreground">Report Type</label>
            <Select defaultValue="sdg3">
              <SelectTrigger className="bg-white/50 border-none">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sdg3">SDG 3: Good Health & Well-being</SelectItem>
                <SelectItem value="regional">Regional Accessibility Audit</SelectItem>
                <SelectItem value="emergency">Emergency Response Summary</SelectItem>
                <SelectItem value="usage">Platform Utilization Metrics</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase text-muted-foreground">Time Period</label>
            <Select defaultValue="q1">
              <SelectTrigger className="bg-white/50 border-none">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last7">Last 7 Days</SelectItem>
                <SelectItem value="last30">Last 30 Days</SelectItem>
                <SelectItem value="q1">Q1 2026 (Jan - Mar)</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <AnimatePresence>
          {lastGenerated && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-3 bg-emerald-50 rounded-lg flex items-center gap-3 border border-emerald-100"
            >
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <div className="text-xs text-emerald-700">
                <span className="font-bold">Ready:</span> {lastGenerated}
              </div>
              <Button size="sm" variant="ghost" className="ml-auto h-7 px-2 text-[10px] text-emerald-700 hover:bg-emerald-100 uppercase font-bold">
                <Download className="w-3 h-3 mr-1" /> Download PDF
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
      <CardFooter className="bg-primary/5 rounded-b-xl border-t border-primary/10">
        <Button 
          className="w-full rounded-xl" 
          onClick={handleGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating Health Insights...
            </>
          ) : (
            "Generate NGO Report"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};
