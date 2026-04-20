import { describe, expect, it } from "vitest";
import {
  buildAlreadySubmittedFeedbackState,
  buildEvaluationFeedbackPayload,
  createSelectedLabelsFromFactors,
  getFeedbackStatusFromState,
  getFeedbackSubmitErrorMessage,
  isFeedbackFormComplete,
} from "./evaluatorFeedback.helpers";

describe("evaluatorFeedback helpers", () => {
  it("maps contributing factors into the feedback payload shape", () => {
    const selectedLabels = createSelectedLabelsFromFactors([
      { factor: "Technical Viability", success_label: "Medium" },
      { factor: "Financial Viability", success_label: "High" },
      { factor: "Market Potential", success_label: "Low" },
      { factor: "Management Capability", success_label: "High" },
      { factor: "Socio-Economic Impact", success_label: "Medium" },
      {
        factor: "Environmental and Health Impact & Gender Sensitivity",
        success_label: "Low",
      },
    ]);

    expect(selectedLabels).toEqual({
      marketing_label: "Low",
      technological_label: "Medium",
      financial_label: "High",
      management_label: "High",
      socio_economic_label: "Medium",
      environmental_label: "Low",
    });
  });

  it("requires all six labels", () => {
    const completeSelection = {
      marketing_label: "High",
      technological_label: "High",
      financial_label: "High",
      management_label: "High",
      socio_economic_label: "High",
      environmental_label: "High",
    } as const;

    expect(isFeedbackFormComplete(completeSelection)).toBe(true);
    expect(
      isFeedbackFormComplete({
        ...completeSelection,
        environmental_label: null,
      })
    ).toBe(false);
  });

  it("builds the exact feedback payload required by the backend", () => {
    expect(
      buildEvaluationFeedbackPayload({
        marketing_label: "High",
        technological_label: "Medium",
        financial_label: "Low",
        management_label: "High",
        socio_economic_label: "Medium",
        environmental_label: "Low",
      })
    ).toEqual({
      marketing_label: "High",
      technological_label: "Medium",
      financial_label: "Low",
      management_label: "High",
      socio_economic_label: "Medium",
      environmental_label: "Low",
    });
  });

  it("normalizes duplicate-submission errors to the required UI message", () => {
    expect(
      getFeedbackSubmitErrorMessage({
        success: false,
        statusCode: 409,
        message: "Conflict",
        correlationId: "trace-1",
        timestamp: "2026-04-19T10:00:00.000Z",
        path: "/api/v1/evaluation/project-123/feedback",
        data: null,
      })
    ).toBe("You have already submitted feedback for this project.");
  });

  it("maps backend feedback_state into UI lock status", () => {
    expect(
      getFeedbackStatusFromState({
        submitted: true,
        submitted_at: "2026-04-19T10:00:00.000Z",
        can_submit: false,
      })
    ).toBe("already-submitted");
    expect(
      getFeedbackStatusFromState({
        submitted: false,
        submitted_at: null,
        can_submit: false,
      })
    ).toBe("already-submitted");
    expect(
      getFeedbackStatusFromState({
        submitted: false,
        submitted_at: null,
        can_submit: true,
      })
    ).toBe("idle");
    expect(getFeedbackStatusFromState(null)).toBe("idle");
  });

  it("builds a lock state for 409 duplicate submissions", () => {
    expect(buildAlreadySubmittedFeedbackState()).toEqual({
      submitted: true,
      submitted_at: null,
      can_submit: false,
    });
  });
});
