import { ExportProjectData } from "@/types/pdf-export/export.types";
import {
  ProjectProposal,
  ContributingFactor,
  AIAnalysisSummary,
} from "@/types/prediction";
import { Recommendation } from "@/types/recommendation/recommendation.type";
import {
  mapImpactLevel,
  getSectionIconAndColor,
} from "@/utils/evaluation/adapters";

export function adaptExportDataToPdfProps(data: ExportProjectData) {
  const selectedProject: ProjectProposal = {
    id: "", // Used mainly for UI routing, not strictly needed for PDF visually, but providing empty string
    title: data.project_title,
    proponent: data.company_name,
    sector: data.sector,
    budget: data.budget ? `₱${Number(data.budget).toLocaleString()}` : "N/A",
    submissionDate: new Date(data.evaluated_at).toISOString().split("T")[0],
    status: data.status_label as ProjectProposal["status"],
    successRate: Math.round(data.success_score),
    confidence: Math.round(data.confidence_score),
    analysisDate: data.evaluated_at,
  };

  const contributingFactors: ContributingFactor[] = data.section_factors.map(
    (factor) => ({
      factor: factor.factor_name,
      score: Math.round(factor.score),
      category:
        factor.score >= 75
          ? "strong"
          : factor.score >= 60
            ? "moderate"
            : "critical",
    })
  );

  const aiAnalysis: AIAnalysisSummary = {
    strengths: data.analysis_summary.strengths,
    areasForAttention: data.analysis_summary.areas_for_attention,
    marketAssessment: data.analysis_summary.market_assessment,
  };

  const recommendations: Recommendation[] = data.recommendations.map(
    (rec, index) => {
      const iconConfig = getSectionIconAndColor(rec.category);
      const normalizedImpact = mapImpactLevel(rec.impact_level);

      return {
        id: `export-rec-${index}`,
        recommendationId: null,
        title: rec.title,
        category: rec.category,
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
        score: 0, // Fallback as score isn't per recommendation in export
        description: rec.description,
        impact: normalizedImpact,
        actionItems: rec.action_items.map((item, itemIndex) => ({
          id: `action-${index}-${itemIndex}`,
          description: item.description,
          displayOrder: item.display_order,
        })),
      };
    }
  );

  return {
    selectedProject,
    contributingFactors,
    aiAnalysis,
    recommendations,
  };
}
