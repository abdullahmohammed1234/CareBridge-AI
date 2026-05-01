import React from "react";
import { 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  Shield,
  Stethoscope,
  Ambulance,
  MapPin
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { VoicePlaybackButton } from "./VoicePlaybackButton";

export interface HealthAssessment {
  urgencyLevel: 'Low' | 'Moderate' | 'High' | 'Emergency';
  possibleCauses: string[];
  recommendedActions: string[];
  warningSigns: string[];
  seekProfessionalCare: boolean;
  explanation: string;
  disclaimer: string;
  followUp?: {
    question: string;
    type: "buttons" | "select" | "slider" | "text";
    options?: string[];
  } | null;
}

interface HealthResponseCardProps {
  assessment: HealthAssessment;
}

export function HealthResponseCard({ assessment }: HealthResponseCardProps) {
  const navigate = useNavigate();
  const urgencyColors = {
    Low: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800",
    Moderate: "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800",
    High: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800",
    Emergency: "bg-destructive/10 text-destructive border-destructive/20 animate-pulse"
  };

  const urgencyIcons = {
    Low: <Info className="h-5 w-5" />,
    Moderate: <AlertCircle className="h-5 w-5" />,
    High: <AlertTriangle className="h-5 w-5" />,
    Emergency: <Ambulance className="h-5 w-5" />
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto space-y-4 my-6"
    >
      <Card className={cn(
        "border-2 overflow-hidden shadow-xl transition-all duration-500",
        assessment.urgencyLevel === 'Emergency' ? "ring-4 ring-destructive/20 border-destructive" : ""
      )}>
        <CardHeader className={cn(
          "flex flex-row items-center justify-between py-4 border-b",
          urgencyColors[assessment.urgencyLevel]
        )}>
          <div className="flex items-center gap-3">
            {urgencyIcons[assessment.urgencyLevel]}
            <CardTitle className="text-lg font-bold">
              {assessment.urgencyLevel} Urgency
            </CardTitle>
          </div>
          <Badge variant="outline" className="bg-white/50 backdrop-blur-sm dark:bg-black/50">
            AI Triage Guidance
          </Badge>
        </CardHeader>

        <CardContent className="p-6 space-y-6 bg-gradient-to-b from-card to-muted/30">
          {/* Main Explanation */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-primary flex items-center gap-2">
                <Stethoscope className="h-4 w-4" />
                Assessment Summary
              </h3>
              <VoicePlaybackButton text={assessment.explanation} size="sm" className="h-8 w-8" />
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
              {assessment.explanation}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Possible Causes */}
            {assessment.possibleCauses?.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <Info className="h-3 w-3" />
                  Possible Considerations
                </h4>
                <ul className="space-y-2">
                  {assessment.possibleCauses.map((cause, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      {cause}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommended Actions */}
            {assessment.recommendedActions?.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <CheckCircle2 className="h-3 w-3" />
                  Recommended Next Steps
                </h4>
                <ul className="space-y-2">
                  {assessment.recommendedActions.map((action, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <ArrowRight className="mt-1 h-3 w-3 text-green-500 shrink-0" />
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Warning Signs */}
          {assessment.warningSigns?.length > 0 && (
            <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/10 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-destructive flex items-center gap-2">
                <AlertTriangle className="h-3 w-3" />
                Seek Immediate Help If
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {assessment.warningSigns.map((sign, i) => (
                  <li key={i} className="text-xs text-destructive/90 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-destructive" />
                    {sign}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Professional Care Status */}
          {assessment.seekProfessionalCare && (
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 text-primary text-sm font-medium border border-primary/20">
                <Stethoscope className="h-5 w-5" />
                <span>We recommend consulting a healthcare professional for this concern.</span>
              </div>
              {(assessment.urgencyLevel === 'High' || assessment.urgencyLevel === 'Emergency') && (
                <Button 
                  className="w-full gap-2 rounded-xl h-11" 
                  onClick={() => navigate('/clinics')}
                >
                  <MapPin className="h-4 w-4" />
                  Find Nearest Clinic
                </Button>
              )}
            </div>
          )}

          {/* Disclaimer */}
          <div className="pt-4 mt-6 border-t border-dashed">
            <div className="flex gap-2 text-[10px] text-muted-foreground italic leading-tight">
              <Shield className="h-3 w-3 shrink-0" />
              <p>{assessment.disclaimer || "This tool provides informational guidance only and is not a substitute for professional medical advice, diagnosis, or treatment."}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {assessment.urgencyLevel === 'Emergency' && (
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="p-4 bg-destructive text-destructive-foreground rounded-xl text-center shadow-lg font-bold"
        >
          🚨 EMERGENCY: PLEASE CALL YOUR LOCAL EMERGENCY SERVICES IMMEDIATELY
        </motion.div>
      )}
    </motion.div>
  );
}
