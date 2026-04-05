import { EvaluationDetails } from "@/types/evaluation";
import {
  ProjectProposal,
  ContributingFactor,
  AIAnalysisSummary,
} from "@/types/prediction";
import {
  Recommendation,
  ImpactLevel,
} from "@/types/recommendation/recommendation.type";
import {
  Lightbulb,
  DollarSign,
  Wrench,
  Users,
  TrendingUp,
  FileText,
  type LucideIcon,
} from "lucide-react";

/**
 * Shared adapters for transforming API evaluation data to UI formats
 * Used across Prediction and Recommendation pages
 */

const STATUS_MAP: Record<string, ProjectProposal["status"]> = {
  "Likely Successful": "Likely Successful",
  "Moderate Risk": "Moderate Risk",
  "At Risk": "At Risk",
  "Needs Revision": "Needs Revision",
};

function mapSuccessLabelToScore(label: "High" | "Medium" | "Low"): number {
  if (label === "High") return 85;
  if (label === "Medium") return 65;
  return 45;
}

/**
 * Maps backend impact_level to valid ImpactLevel literal values.
 * Handles formats like "High Impact", "critical", "Medium", etc.
 */
export function mapImpactLevel(impactLevel: string): ImpactLevel {
  const normalized = impactLevel.toLowerCase().trim();

  // Extract first word to handle "High Impact" format
  const firstWord = normalized.split(/\s+/)[0];

  // Map backend values - checking both full string and first word
  if (normalized === "critical" || firstWord === "critical")
    return "Critical Impact";
  if (normalized === "high" || firstWord === "high") return "High Impact";
  if (
    normalized === "medium" ||
    normalized === "moderate" ||
    firstWord === "medium" ||
    firstWord === "moderate"
  )
    return "Medium Impact";
  if (normalized === "low" || firstWord === "low") return "Low Impact";

  // Default to medium for unknown values
  console.warn(`Unknown impact level: ${impactLevel}, defaulting to medium`);
  return "Medium Impact";
}

export function adaptEvaluationToProjectProposal(
  evaluation: EvaluationDetails
): ProjectProposal {
  const successRate = Math.round(
    evaluation.meta_evaluation.overall_success_rate
  );
  const fallbackStatus: ProjectProposal["status"] =
    successRate >= 85
      ? "Likely Successful"
      : successRate >= 70
        ? "Moderate Risk"
        : successRate >= 50
          ? "At Risk"
          : "Needs Revision";

  return {
    id: evaluation.project_id,
    title: evaluation.project_title,
    proponent: evaluation.proponent.name,
    sector: evaluation.sector || "Technology",
    budget:
      evaluation.budget != null
        ? `₱${evaluation.budget.toLocaleString()}`
        : "N/A",
    submissionDate: new Date(evaluation.evaluated_at)
      .toISOString()
      .split("T")[0],
    status:
      STATUS_MAP[evaluation.meta_evaluation.status_label] ?? fallbackStatus,
    successRate,
    confidence: Math.round(evaluation.meta_evaluation.overall_confidence),
    analysisDate: new Date(evaluation.evaluated_at).toISOString().split("T")[0],
  };
}

export function adaptSectionScoresToContributingFactors(
  evaluation: EvaluationDetails
): ContributingFactor[] {
  return evaluation.section_results.map((sectionResult) => ({
    factor: sectionResult.section_name,
    success_label: sectionResult.success_label,
  }));
}

export function adaptAnalysisSummary(
  evaluation: EvaluationDetails
): AIAnalysisSummary {
  return {
    strengths: evaluation.analysis_summary.strengths,
    areasForAttention: evaluation.analysis_summary.areas_for_attention,
    marketAssessment: evaluation.analysis_summary.market_assessment,
  };
}

interface SectionIconConfig {
  icon: LucideIcon;
  color: string;
  bgColor: string;
  borderColor: string;
}

export function getSectionIconAndColor(sectionName: string): SectionIconConfig {
  const lowerName = sectionName.toLowerCase();

  if (lowerName.includes("financial") || lowerName.includes("budget")) {
    return {
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    };
  }

  if (lowerName.includes("technical") || lowerName.includes("technology")) {
    return {
      icon: Wrench,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    };
  }

  if (
    lowerName.includes("team") ||
    lowerName.includes("management") ||
    lowerName.includes("capability")
  ) {
    return {
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    };
  }

  if (lowerName.includes("market") || lowerName.includes("business")) {
    return {
      icon: TrendingUp,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
    };
  }

  if (lowerName.includes("regulatory") || lowerName.includes("compliance")) {
    return {
      icon: FileText,
      color: "text-gray-600",
      bgColor: "bg-gray-50",
      borderColor: "border-gray-200",
    };
  }

  return {
    icon: Lightbulb,
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/20",
  };
}

export function adaptEvaluationToRecommendations(
  evaluation: EvaluationDetails
): Recommendation[] {
  const recommendationIdCounts = new Map<string, number>();

  return evaluation.section_results
    .filter((sectionResult) => {
      const title = sectionResult.recommendation?.title?.toLowerCase().trim();
      return title !== "no recommendation" && title !== "none";
    })
    .map((sectionResult, index) => {
      const iconConfig = getSectionIconAndColor(sectionResult.section_name);
      const rec = sectionResult.recommendation;
      const backendRecommendationId = rec.id?.trim() || null;
      const sectionSlug = sectionResult.section_name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      const fallbackBaseId = `${evaluation.project_id}-recommendation-${sectionSlug}-${rec.display_order ?? index + 1}`;
      const baseUiId = backendRecommendationId || fallbackBaseId;
      const duplicateCount = recommendationIdCounts.get(baseUiId) ?? 0;
      recommendationIdCounts.set(baseUiId, duplicateCount + 1);
      const uiRecommendationId =
        duplicateCount === 0
          ? baseUiId
          : `${baseUiId}-duplicate-${duplicateCount + 1}`;

      const actionItems = [...rec.action_items]
        .sort((first, second) => first.display_order - second.display_order)
        .map((item, index) => ({
          id: item.id,
          recommendationId: item.recommendation_id,
          description: item.description,
          displayOrder: item.display_order ?? index + 1,
        }));

      // Normalize impact level first to handle formats like "High Impact"
      const normalizedImpact = mapImpactLevel(rec.impact_level);

      return {
        id: uiRecommendationId,
        recommendationId: backendRecommendationId,
        title: rec.title,
        category: sectionResult.section_name,
        priority:
          normalizedImpact === "High Impact" ||
          normalizedImpact === "Critical Impact"
            ? "high"
            : normalizedImpact === "Medium Impact"
              ? "medium"
              : "low",
        icon: iconConfig.icon,
        color: iconConfig.color,
        bgColor: iconConfig.bgColor,
        borderColor: iconConfig.borderColor,
        score: mapSuccessLabelToScore(sectionResult.success_label),
        description: rec.description,
        impact: normalizedImpact,
        actionItems,
      };
    });
}
