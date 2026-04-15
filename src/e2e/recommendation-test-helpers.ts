import type { Route } from "@playwright/test";

export type ApiResponse<T, M = Record<string, unknown>> = {
  success: boolean;
  statusCode: number;
  message: string;
  correlationId: string;
  timestamp: string;
  path: string;
  data: T;
  meta?: M;
};

export type ProjectMinimal = {
  id: string;
  project_title: string;
  proponent_name: string;
  overall_success_rate: number;
  overall_confidence: number;
  created_at: string;
  evaluated_at: string;
  sector: string;
};

type ActionItemInfo = {
  id: string;
  recommendation_id: string;
  description: string;
  display_order: number;
};

type RecommendationInfo = {
  id: string;
  category: string;
  impact_level: string;
  title: string;
  description: string;
  display_order: number;
  action_items: ActionItemInfo[];
};

export type EvaluationDetails = {
  project_id: string;
  project_title: string;
  budget: number;
  sector: string;
  evaluated_at: string;
  evaluator: {
    id: string;
    name: string;
    email: string;
  };
  proponent: {
    id: string;
    name: string;
    email: string;
    contact_number: string;
  };
  meta_evaluation: {
    overall_success_rate: number;
    overall_confidence: number;
    status_label: string;
  };
  analysis_summary: {
    strengths: string;
    areas_for_attention: string;
    market_assessment: string;
  };
  ai_summary: {
    content: string;
    generated_at: string;
  };
  section_results: Array<{
    evaluation_id: string;
    section_name: string;
    success_label: "High" | "Medium" | "Low";
    confidence_score: number;
    explanation: {
      id: string;
      reasoning: string;
      key_insights: string;
    };
    recommendation: RecommendationInfo;
    model_version: {
      model_name: string;
      version_tag: string;
      storage_path: string;
    };
  }>;
};

export function createEvaluationDetails(): EvaluationDetails {
  return {
    project_id: "project-1",
    project_title: "Sustainable Fisheries Program",
    budget: 2500000,
    sector: "Agriculture",
    evaluated_at: "2026-04-12T08:00:00.000Z",
    evaluator: {
      id: "evaluator-1",
      name: "Recommendation Tester",
      email: "evaluator@dost.gov.ph",
    },
    proponent: {
      id: "proponent-1",
      name: "Coastal Innovation Group",
      email: "proponent@dost.gov.ph",
      contact_number: "09171234567",
    },
    meta_evaluation: {
      overall_success_rate: 82,
      overall_confidence: 88,
      status_label: "Moderate Risk",
    },
    analysis_summary: {
      strengths: "Strong local support and capable implementation partners.",
      areas_for_attention:
        "Distribution and storage capacity need reinforcement.",
      market_assessment: "Regional demand is stable with room for expansion.",
    },
    ai_summary: {
      content:
        "The project has strong potential, but post-harvest logistics should be improved to reduce spoilage and expand market access.",
      generated_at: "2026-04-12T08:05:00.000Z",
    },
    section_results: [
      {
        evaluation_id: "evaluation-1",
        section_name: "Operations",
        success_label: "Medium",
        confidence_score: 0.88,
        explanation: {
          id: "explanation-1",
          reasoning:
            "Logistics constraints are the main issue affecting the implementation timeline.",
          key_insights:
            "Cold storage and delivery coordination are the most immediate gaps.",
        },
        recommendation: {
          id: "recommendation-1",
          category: "Operations",
          impact_level: "High Impact",
          title: "Improve distribution planning",
          description:
            "Strengthen delivery coordination and storage planning to reduce losses after harvest.",
          display_order: 1,
          action_items: [
            {
              id: "action-item-1",
              recommendation_id: "recommendation-1",
              description:
                "Map current storage bottlenecks across partner sites.",
              display_order: 1,
            },
            {
              id: "action-item-2",
              recommendation_id: "recommendation-1",
              description:
                "Pilot refrigerated transport for high-volume routes.",
              display_order: 2,
            },
          ],
        },
        model_version: {
          model_name: "gpt",
          version_tag: "test",
          storage_path: "models/test",
        },
      },
    ],
  };
}

export function buildApiResponse<T, M = Record<string, unknown>>(
  path: string,
  data: T,
  meta?: M
): ApiResponse<T, M> {
  return {
    success: true,
    statusCode: 200,
    message: "OK",
    correlationId: "playwright-correlation-id",
    timestamp: "2026-04-14T09:30:00.000Z",
    path,
    data,
    ...(meta ? { meta } : {}),
  };
}

export async function fulfillJson(route: Route, response: unknown) {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(response),
  });
}
