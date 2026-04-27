import { describe, expect, it, vi } from "vitest";
import {
  DollarSign,
  FileText,
  Lightbulb,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import {
  adaptAnalysisSummary,
  adaptEvaluationToProjectProposal,
  adaptEvaluationToRecommendations,
  adaptSectionScoresToContributingFactors,
  getSectionIconAndColor,
  mapImpactLevel,
} from "./adapters";
import { createEvaluation, createSectionResult } from "./adapters.test-helpers";

describe("evaluation adapters", () => {
  it("maps impact levels from different backend formats", () => {
    expect(mapImpactLevel("critical")).toBe("Critical Impact");
    expect(mapImpactLevel("High Impact")).toBe("High Impact");
    expect(mapImpactLevel("moderate")).toBe("Medium Impact");
    expect(mapImpactLevel("low")).toBe("Low Impact");
  });
  it("defaults unknown impact levels to medium and warns once", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(mapImpactLevel("unexpected")).toBe("Medium Impact");
    expect(warnSpy).toHaveBeenCalledWith(
      "Unknown impact level: unexpected, defaulting to medium"
    );
  });
  it("adapts evaluation details into a project proposal", () => {
    const result = adaptEvaluationToProjectProposal(createEvaluation());
    expect(result).toEqual({
      id: "project-1",
      title: "Solar Drying Facility",
      proponent: "Farmer Cooperative",
      sector: "Agriculture",
      budget: "₱1,250,000",
      submissionDate: "2026-04-10",
      status: "Moderate Risk",
      successRate: 84.6,
      confidence: 91.4,
      analysisDate: "2026-04-10",
      evaluatedAt: "2026-04-10T12:00:00.000Z",
    });
  });
  it("uses fallback values when sector, budget, or status are missing", () => {
    const result = adaptEvaluationToProjectProposal(
      createEvaluation({
        budget: undefined,
        sector: undefined,
        meta_evaluation: {
          overall_success_rate: 45.2,
          overall_confidence: 77.1,
          status_label: "Unknown Label",
        },
      })
    );
    expect(result.sector).toBe("Technology");
    expect(result.budget).toBe("N/A");
    expect(result.status).toBe("Needs Revision");
  });
  it("adapts section scores and analysis summary into simpler UI data", () => {
    const evaluation = createEvaluation({
      section_results: [
        createSectionResult({
          section_name: "Financial Planning",
          success_label: "High",
        }),
        createSectionResult({
          section_name: "Technical Feasibility",
          success_label: "Medium",
        }),
      ],
    });
    expect(adaptSectionScoresToContributingFactors(evaluation)).toEqual([
      { factor: "Financial Planning", success_label: "High" },
      { factor: "Technical Feasibility", success_label: "Medium" },
    ]);
    expect(adaptAnalysisSummary(evaluation)).toEqual({
      strengths: "Strong market demand",
      areasForAttention: "Improve logistics plan",
      marketAssessment: "Good opportunity",
    });
  });
  it("returns the correct icon and colors for known section names", () => {
    expect(getSectionIconAndColor("Financial Capacity").icon).toBe(DollarSign);
    expect(getSectionIconAndColor("Technical Feasibility").icon).toBe(Wrench);
    expect(getSectionIconAndColor("Team Capability").icon).toBe(Users);
    expect(getSectionIconAndColor("Market Validation").icon).toBe(TrendingUp);
    expect(getSectionIconAndColor("Regulatory Compliance").icon).toBe(FileText);
    expect(getSectionIconAndColor("General Innovation").icon).toBe(Lightbulb);
  });
  it("adapts recommendations, sorts action items, and maps priority", () => {
    const evaluation = createEvaluation({
      section_results: [
        createSectionResult({
          section_name: "Financial Planning",
          recommendation: {
            id: "rec-1",
            category: "Finance",
            impact_level: "critical",
            title: "Improve budgeting",
            description: "Track budget monthly.",
            display_order: 1,
            action_items: [
              {
                id: "item-2",
                recommendation_id: "rec-1",
                description: "Second action",
                display_order: 2,
              },
              {
                id: "item-1",
                recommendation_id: "rec-1",
                description: "First action",
                display_order: 1,
              },
            ],
          },
        }),
      ],
    });
    const result = adaptEvaluationToRecommendations(evaluation);
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({
      id: "rec-1",
      recommendationId: "rec-1",
      title: "Improve budgeting",
      category: "Finance",
      priority: "high",
      impact: "Critical Impact",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      actionItems: [
        {
          id: "item-1",
          recommendationId: "rec-1",
          description: "First action",
          displayOrder: 1,
        },
        {
          id: "item-2",
          recommendationId: "rec-1",
          description: "Second action",
          displayOrder: 2,
        },
      ],
    });
    expect(result[0]?.icon).toBe(DollarSign);
  });
  it("filters out placeholder recommendations like none and no recommendation", () => {
    const evaluation = createEvaluation({
      section_results: [
        createSectionResult({
          recommendation: {
            id: "rec-1",
            category: "Finance",
            impact_level: "High Impact",
            title: "No Recommendation",
            description: "Nothing to show",
            display_order: 1,
            action_items: [],
          },
        }),
        createSectionResult({
          section_name: "Technical Feasibility",
          recommendation: {
            id: "rec-2",
            category: "Technical",
            impact_level: "Low",
            title: "none",
            description: "Nothing to show",
            display_order: 2,
            action_items: [],
          },
        }),
        createSectionResult({
          section_name: "Market Validation",
          recommendation: {
            id: "rec-3",
            category: "Market",
            impact_level: "Medium",
            title: "Improve product demand checks",
            description: "Validate customer demand.",
            display_order: 3,
            action_items: [],
          },
        }),
      ],
    });
    const result = adaptEvaluationToRecommendations(evaluation);
    expect(result).toHaveLength(1);
    expect(result[0]?.title).toBe("Improve product demand checks");
  });
  it("creates fallback ids and unique duplicate ids when backend ids are missing", () => {
    const evaluation = createEvaluation({
      section_results: [
        createSectionResult({
          section_name: "Market Validation",
          recommendation: {
            id: "   ",
            category: "Market",
            impact_level: "Medium",
            title: "Check demand",
            description: "Study customer needs.",
            display_order: 2,
            action_items: [],
          },
        }),
        createSectionResult({
          section_name: "Market Validation",
          recommendation: {
            id: "   ",
            category: "Market",
            impact_level: "Medium",
            title: "Check demand again",
            description: "Repeat the study.",
            display_order: 2,
            action_items: [],
          },
        }),
      ],
    });
    const result = adaptEvaluationToRecommendations(evaluation);
    expect(result[0]?.id).toBe("project-1-recommendation-market-validation-2");
    expect(result[0]?.recommendationId).toBeNull();
    expect(result[1]?.id).toBe(
      "project-1-recommendation-market-validation-2-duplicate-2"
    );
  });
});
