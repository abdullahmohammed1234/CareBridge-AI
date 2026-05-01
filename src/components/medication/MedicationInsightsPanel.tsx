import React, { useState, useEffect } from 'react';
import { Medication } from '../../lib/db';
import { getMedicationInsights } from '../../lib/gemini';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, ShieldCheck, AlertTriangle, BookOpen, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Skeleton } from '@/components/ui/skeleton';

interface MedicationInsightsPanelProps {
  medication: Medication | null;
}

export const MedicationInsightsPanel: React.FC<MedicationInsightsPanelProps> = ({ medication }) => {
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (medication) {
      fetchInsights();
    }
  }, [medication?.id]);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const data = await getMedicationInsights(medication);
      setInsights(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!medication) {
    return (
      <div className="h-full flex items-center justify-center p-8 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
            <Info className="text-slate-300 w-6 h-6" />
          </div>
          <p className="text-slate-500 text-sm font-medium">Select a medication to view AI insights</p>
        </div>
      </div>
    );
  }

  return (
    <Card className="h-full border-none shadow-none bg-transparent">
      <CardHeader className="px-0 pt-0">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-500" />
          Medication Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0 space-y-6">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <Skeleton className="h-24 w-full rounded-2xl" />
              <Skeleton className="h-32 w-full rounded-2xl" />
              <Skeleton className="h-20 w-full rounded-2xl" />
            </motion.div>
          ) : insights ? (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
                <h4 className="text-sm font-bold text-indigo-700 flex items-center gap-2 mb-2">
                  <BookOpen className="w-4 h-4" />
                  What is this for?
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {insights.summary}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 px-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  Simplified Instructions
                </h4>
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <p className="text-sm text-slate-600 italic">
                    "{insights.simplifiedInstructions}"
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 px-1">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  Precautions
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {insights.precautions?.map((item: string, i: number) => (
                    <div key={i} className="flex gap-2 p-3 bg-amber-50/30 rounded-xl text-xs text-amber-900 border border-amber-100/30">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-rose-50/30 rounded-2xl border border-rose-100/50">
                <h4 className="text-sm font-bold text-rose-700 mb-1">If you miss a dose</h4>
                <p className="text-xs text-rose-800/80 leading-relaxed">
                  {insights.missingDoseGuidance}
                </p>
              </div>

              <div className="text-[10px] text-slate-400 bg-slate-50 p-3 rounded-xl leading-snug italic">
                Disclaimer: This information is AI-generated for educational purposes only. It is not professional medical advice. Always follow the specific instructions provided by your clinician or pharmacist.
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-10">
              <p className="text-slate-400 text-sm">Failed to generate insights. Please try again later.</p>
            </div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
};
