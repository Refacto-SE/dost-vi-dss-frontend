import { getErrorMessage, getErrorStatusCode } from "@/lib/errors";
import { type ContributingFactor } from "@/types/prediction";
import {
  type EvaluationFeedbackRequest,
  type FeedbackStateInfo,
} from "@/types/evaluation";
import { type SuccessLabel } from "@/utils/classification";

export const FEEDBACK_ASPECTS = [
  {
    field: "technological_label",
    label: "Technical Viability",
  },
  {
    field: "financial_label",
    label: "Financial Viability",
  },
  {
    field: "marketing_label",
    label: "Market Potential",
  },
  {
    field: "management_label",
    label: "Management Capability",
  },
  {
    field: "socio_economic_label",
    label: "Socio-Economic Impact",
  },
  {
    field: "environmental_label",
    label: "Environmental and Health Impact & Gender Sensitivity",
  },
] as const;

export type FeedbackAspectField = (typeof FEEDBACK_ASPECTS)[number]["field"];

export type SelectedFeedbackLabels = Record<
  FeedbackAspectField,
  SuccessLabel | null
>;

export type FeedbackStatus = "idle" | "submitted" | "already-submitted";

const FACTOR_TO_FIELD: Record<string, FeedbackAspectField> = Object.fromEntries(
  FEEDBACK_ASPECTS.map((aspect) => [aspect.label, aspect.field])
) as Record<string, FeedbackAspectField>;

export function createEmptySelectedLabels(): SelectedFeedbackLabels {
  return {
    marketing_label: null,
    technological_label: null,
    financial_label: null,
    management_label: null,
    socio_economic_label: null,
    environmental_label: null,
  };
}

export function createSelectedLabelsFromFactors(
  contributingFactors: ContributingFactor[]
): SelectedFeedbackLabels {
  const selectedLabels = createEmptySelectedLabels();

  for (const factor of contributingFactors) {
    const field = FACTOR_TO_FIELD[factor.factor];
    if (field) {
      selectedLabels[field] = factor.success_label;
    }
  }

  return selectedLabels;
}

export function isFeedbackFormComplete(
  selectedLabels: SelectedFeedbackLabels
): boolean {
  return FEEDBACK_ASPECTS.every(
    (aspect) => selectedLabels[aspect.field] !== null
  );
}

export function buildEvaluationFeedbackPayload(
  selectedLabels: SelectedFeedbackLabels
): EvaluationFeedbackRequest {
  return {
    marketing_label: selectedLabels.marketing_label!,
    technological_label: selectedLabels.technological_label!,
    financial_label: selectedLabels.financial_label!,
    management_label: selectedLabels.management_label!,
    socio_economic_label: selectedLabels.socio_economic_label!,
    environmental_label: selectedLabels.environmental_label!,
  };
}

export function getFeedbackSubmitErrorMessage(error: unknown): string {
  if (getErrorStatusCode(error) === 409) {
    return "You have already submitted feedback for this project.";
  }

  return getErrorMessage(error);
}

export function getFeedbackStatusFromState(
  feedbackState?: FeedbackStateInfo | null
): FeedbackStatus {
  if (!feedbackState) {
    return "idle";
  }

  if (feedbackState.submitted || feedbackState.can_submit === false) {
    return "already-submitted";
  }

  return "idle";
}

export function buildAlreadySubmittedFeedbackState(): FeedbackStateInfo {
  return {
    submitted: true,
    submitted_at: null,
    can_submit: false,
  };
}
