import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { Info, CheckCircle, AlertTriangle, BarChart2 } from "lucide-react";
import { AIAnalysisSummary } from "@/types/prediction-page-types";
import { AnalysisCard } from "./AnalysisCard";

interface AnalysisSummaryProps {
  aiAnalysis: AIAnalysisSummary;
}

export function AnalysisSummary({ aiAnalysis }: AnalysisSummaryProps) {
  return (
    <div>
      <Card className="border-[#0033A0]/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#0033A0]">
            <Info className="w-5 h-5" />
            AI Analysis Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <AnalysisCard
            icon={CheckCircle}
            title="Strengths Identified"
            text={aiAnalysis.strengths}
            color="green"
          />

          <AnalysisCard
            icon={AlertTriangle}
            title="Areas for Attention"
            text={aiAnalysis.areasForAttention}
            color="orange"
          />

          <AnalysisCard
            icon={BarChart2}
            title="Market Assessment"
            text={aiAnalysis.marketAssessment}
            color="blue"
          />
        </CardContent>
      </Card>
    </div>
  );
}
