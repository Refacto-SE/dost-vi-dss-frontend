import type { EvaluationDetails, SectionResult } from "@/types/evaluation";

export function createSectionResult(
  overrides: Partial<SectionResult> = {}
): SectionResult {
  return {
    evaluation_id: "eval-1",
    section_name: "Financial Planning",
    success_label: "High",
    confidence_score: 92,
    explanation: {
      id: "exp-1",
      reasoning: "Strong financial basis",
      key_insights: "Stable budget",
    },
    recommendation: {
      id: "rec-1",
      category: "Finance",
      impact_level: "High Impact",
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
    model_version: {
      model_name: "model",
      version_tag: "v1",
      storage_path: "/models/v1",
    },
    ...overrides,
  };
}

export function createEvaluation(
  overrides: Partial<EvaluationDetails> = {}
): EvaluationDetails {
  return {
    project_id: "project-1",
    feedback_state: {
      can_submit: true,
      submitted: false,
      submitted_at: "2026-04-10T12:00:00.000Z",
    },
    project_title: "Solar Drying Facility",
    budget: 1250000,
    sector: "Agriculture",
    evaluated_at: "2026-04-10T12:00:00.000Z",
    evaluator: {
      id: "user-1",
      name: "Evaluator One",
      email: "evaluator@example.com",
    },
    proponent: {
      id: "prop-1",
      name: "Farmer Cooperative",
      email: "coop@example.com",
      contact_number: "09123456789",
    },
    meta_evaluation: {
      overall_success_rate: 84.6,
      overall_confidence: 91.4,
      status_label: "Moderate Risk",
    },
    analysis_summary: {
      strengths: "Strong market demand",
      areas_for_attention: "Improve logistics plan",
      market_assessment: "Good opportunity",
    },
    ai_summary: {
      content: "Summary",
      generated_at: "2026-04-10T12:05:00.000Z",
    },
    section_results: [createSectionResult()],
    ...overrides,
  };
}
