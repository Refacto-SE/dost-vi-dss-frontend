import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain } from "lucide-react";
import { useProject } from "@/components/project-selector/project-context/ProjectContext";

export function AISummarySection() {
  const { activeProject } = useProject();
  const [aiSummary, setAiSummary] = useState("");
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  const generateAISummary = async () => {
    setIsGeneratingSummary(true);

    // Simulate AI summary generation
    await new Promise((resolve) => setTimeout(resolve, 2000));

    if (activeProject.project_id === "proj-006") {
      setAiSummary(`CRITICAL RISK ALERT: Your ${activeProject.project_title} project shows extremely high failure probability (${activeProject.overall_success_score}%) with multiple critical risk factors:

IMMEDIATE ACTIONS REQUIRED:

1. Financial Crisis Prevention: The crypto-dependent funding model poses immediate bankruptcy risk. You must secure traditional financing within 2 weeks or face project termination. Current market volatility makes your revenue projections completely unrealistic.

2. Business Model Overhaul: The AI trading component and crypto mining focus must be abandoned immediately. These elements alone reduce success probability by 60%. Pivot to traditional technology services or face guaranteed failure.

3. Legal Compliance Emergency: Operating without proper crypto regulations clearance could result in immediate shutdown. Legal consultation is required within 1 week.

RECOMMENDATION: Strongly consider project termination and proposal of alternative project. If proceeding, implementing ALL critical recommendations might increase success probability to 45-50%, but risk remains extremely high. Expected timeline for basic viability: 3-6 months with significant pivoting.`);
    } else if (activeProject.project_id === "proj-002") {
      setAiSummary(`Based on the analysis of your ${activeProject.project_title} project proposal (${activeProject.overall_success_score}% success rate), the AI identifies moderate risks that can be effectively mitigated:

PRIORITY FOCUS AREAS:

1. Financial Buffer Enhancement: Establish 20% contingency fund to handle aquaculture-specific risks including weather, disease, and market fluctuations. This addresses the primary financial vulnerability.

2. Technical Expertise Gap: Your team shows strong AI/tech skills but limited aquaculture experience. Adding domain experts and establishing partnerships with fish farming cooperatives will significantly reduce implementation risks.

3. Regulatory Preparedness: Environmental permits and compliance requirements are complex in aquaculture. Proactive engagement with DENR and early permit applications can prevent costly delays.

Implementing these recommendations is projected to increase your success probability from ${activeProject.overall_success_score}% to approximately 85-90%, while reducing project risk exposure by 50%. Timeline for implementation: 6-8 weeks.`);
    } else {
      setAiSummary(`Based on the comprehensive analysis of your ${activeProject.project_title} project proposal, our AI recommends focusing on three key optimization areas:

1. Financial Optimization: Implement a phased procurement strategy to reduce initial capital requirements by approximately 25-30%. This approach will significantly improve your project's financial viability score.

2. Technical Resilience: Enhance system reliability through backup planning and local support networks. This addresses the main technical risk factors identified in the analysis.

3. Team Capability Enhancement: Invest in specialized training and consulting to strengthen project execution confidence. This directly impacts the management score which currently shows room for improvement.

Implementing these recommendations is projected to increase your success probability from ${activeProject.overall_success_score}% to approximately ${Math.min(95, activeProject.overall_success_score + 6)}%, while reducing overall project risk exposure by 40%.`);
    }

    setIsGeneratingSummary(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          AI-Powered Executive Summary
        </CardTitle>
        <CardDescription>
          Generate a comprehensive summary of recommendations tailored to your
          project
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!aiSummary ? (
          <div className="text-center py-8">
            <Button
              onClick={generateAISummary}
              disabled={isGeneratingSummary}
              className="bg-primary hover:bg-primary/90"
            >
              {isGeneratingSummary ? (
                <>
                  <Brain className="w-4 h-4 mr-2 animate-spin" />
                  Generating AI Summary...
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4 mr-2" />
                  Generate AI Summary
                </>
              )}
            </Button>
          </div>
        ) : (
          <>
            <div className=" p-4 rounded-lg border border-primary/20">
              <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-wrap">{aiSummary}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="bg-blue-500 text-white"
                onClick={generateAISummary}
                disabled={isGeneratingSummary}
              >
                {isGeneratingSummary ? (
                  <>
                    <Brain className="w-4 h-4 mr-2 animate-spin" />
                    Regenerating...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4 mr-2" />
                    Regenerate
                  </>
                )}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
