import React from "react";
import { ProjectSelector } from "../project-selector/ProjectSelector";
import { Button } from "../../ui/button";
import { Download, Lightbulb } from "lucide-react";
import { RecommendationsList } from "../recommendations-list";
import { AISummarySection } from "../ai-summary-section";
import { RecommendationFeedback } from "../recommendation-feedback";
import { useRecommendations } from "@/hooks/recommendation/useRecommendations";

interface RecommendationsPageProps {
  onNavigate: (page: string) => void;
}

export function RecommendationsPage({ onNavigate }: RecommendationsPageProps) {
  const recommendations = useRecommendations();

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center mt-7">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Lightbulb className="w-8 h-8 text-[#FCD116]" />
          <h1 className="text-3xl font-bold text-[#0033A0]">
            AI-Generated Recommendations
          </h1>
        </div>
        <p className="text-muted-foreground">
          Actionable insights to improve your project&apos;s success probability
        </p>
      </div>

      {/* Project Selector */}
      <ProjectSelector />

      {/* Recommendations List */}
      <RecommendationsList recommendations={recommendations} />

      {/* AI Summary Section */}
      <AISummarySection />

      {/* Recommendation Feedback Section */}
      <RecommendationFeedback recommendations={recommendations} />

      {/* Action Buttons */}
      <div className="flex gap-3 justify-center mb-6">
        <Button
          variant="outline"
          onClick={() => onNavigate("prediction")}
          className="border-[#0033A0] text-[#0033A0] hover:bg-[#0033A0]/10"
        >
          Back to Predictions
        </Button>
        <Button
          className="bg-[#0033A0] hover:bg-[#0033A0]/90"
          onClick={() => onNavigate("reports")}
        >
          <Download className="w-4 h-4 mr-2" />
          Export Full Report
        </Button>
      </div>
    </div>
  );
}
