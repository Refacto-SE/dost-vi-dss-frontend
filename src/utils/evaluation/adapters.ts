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

const STATUS_MAP: Record<
  string,
  "Under Review" | "Analyzed" | "Approved" | "Rejected"
> = {
  "Under Review": "Under Review",
  Analyzed: "Analyzed",
  Approved: "Approved",
  Rejected: "Rejected",
};

/**
 * Maps backend impact_level to valid ImpactLevel type (lowercase to match backend)
 * Handles formats like "High Impact", "critical", "Medium", etc.
 */
function mapImpactLevel(impactLevel: string): ImpactLevel {
  const normalized = impactLevel.toLowerCase().trim();

  // Extract first word to handle "High Impact" format
  const firstWord = normalized.split(/\s+/)[0];

  // Map backend values - checking both full string and first word
  if (normalized === "critical" || firstWord === "critical") return "critical";
  if (normalized === "high" || firstWord === "high") return "high";
  if (
    normalized === "medium" ||
    normalized === "moderate" ||
    firstWord === "medium" ||
    firstWord === "moderate"
  )
    return "medium";
  if (normalized === "low" || firstWord === "low") return "low";

  // Default to medium for unknown values
  console.warn(`Unknown impact level: ${impactLevel}, defaulting to medium`);
  return "medium";
}

export function adaptEvaluationToProjectProposal(
  evaluation: EvaluationDetails
): ProjectProposal {
  return {
    id: evaluation.project_id,
    title: evaluation.project_title,
    proponent: evaluation.proponent.name,
    sector: evaluation.sector || "Technology",
    budget: evaluation.budget
      ? `PHP ${evaluation.budget.toLocaleString()}`
      : "N/A",
    duration: evaluation.duration_months
      ? `${evaluation.duration_months} months`
      : "N/A",
    submissionDate: new Date(evaluation.evaluated_at)
      .toISOString()
      .split("T")[0],
    status: STATUS_MAP[evaluation.meta_evaluation.status_label] || "Analyzed",
    successRate: Math.round(evaluation.meta_evaluation.overall_success_rate),
    confidence: Math.round(evaluation.meta_evaluation.overall_confidence),
    analysisDate: new Date(evaluation.evaluated_at).toISOString().split("T")[0],
  };
}

export function adaptSectionScoresToContributingFactors(
  evaluation: EvaluationDetails
): ContributingFactor[] {
  return evaluation.section_results.map((sectionResult) => ({
    factor: sectionResult.section_name,
    score: Math.round(sectionResult.success_score),
    category:
      sectionResult.success_score >= 75
        ? "strong"
        : sectionResult.success_score >= 60
          ? "moderate"
          : "critical",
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
  return evaluation.section_results.map((sectionResult, index) => {
    const iconConfig = getSectionIconAndColor(sectionResult.section_name);
    const rec = sectionResult.recommendation;

    // Use index as ID to ensure unique numeric IDs (1-based for better UX)
    const numericId = index + 1;

    // Map action items to both suggestedActions and details for compatibility
    const actionItems = rec.action_items.map((item) => item.description);

    // Normalize impact level first to handle formats like "High Impact"
    const normalizedImpact = mapImpactLevel(rec.impact_level);

    return {
      id: numericId,
      title: rec.title,
      category: sectionResult.section_name,
      priority:
        normalizedImpact === "high" || normalizedImpact === "critical"
          ? "high"
          : normalizedImpact === "medium"
            ? "medium"
            : "low",
      icon: iconConfig.icon,
      color: iconConfig.color,
      bgColor: iconConfig.bgColor,
      borderColor: iconConfig.borderColor,
      score: Math.round(sectionResult.success_score),
      description: rec.description,
      impact: normalizedImpact,
      suggestedActions: actionItems,
      details: actionItems,
    };
  });
}
