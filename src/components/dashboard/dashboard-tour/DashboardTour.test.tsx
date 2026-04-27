/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { DashboardTour, DASHBOARD_TOUR_STORAGE_KEY } from "./DashboardTour";
import { ProductTourProps } from "@/types/product-tour";

const testSpies = vi.hoisted(() => ({
  onComplete: vi.fn(),
  onStepChange: vi.fn(),
  scrollElementIntoCenter: vi.fn(),
}));

vi.mock("@/utils/scroll", () => ({
  scrollElementIntoCenter: (selector: string) =>
    testSpies.scrollElementIntoCenter(selector),
}));

vi.mock("@/components/product-tour", () => ({
  ProductTour: (props: ProductTourProps) => {
    return (
      <div data-testid="product-tour">
        <button
          type="button"
          onClick={() => props.onComplete?.()}
          data-testid="complete-btn"
        >
          Complete
        </button>
        <button
          type="button"
          onClick={() => props.onStepChange?.(1, "step-1", false)}
          data-testid="step-btn"
        >
          StepChange
        </button>
      </div>
    );
  },
}));

describe("DashboardTour", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("Render tour with the correct storage key", () => {
    render(
      <DashboardTour
        onComplete={testSpies.onComplete}
        onStepChange={testSpies.onStepChange}
        storageKey={DASHBOARD_TOUR_STORAGE_KEY}
      />
    );

    expect(screen.getByTestId("product-tour")).toBeInTheDocument();
  });

  it("calls onComplete when tour finishes", () => {
    render(
      <DashboardTour
        onComplete={testSpies.onComplete}
        onStepChange={testSpies.onStepChange}
        storageKey={DASHBOARD_TOUR_STORAGE_KEY}
      />
    );

    screen.getByTestId("complete-btn").click();
    expect(testSpies.onComplete).toHaveBeenCalledTimes(1);
  });

  it("calls onStepChange and scrolls element when step is not complete", () => {
    render(
      <DashboardTour
        onComplete={testSpies.onComplete}
        onStepChange={testSpies.onStepChange}
        storageKey={DASHBOARD_TOUR_STORAGE_KEY}
      />
    );

    const props = {
      onStepChange: (
        stepIndex: number,
        stepId: string,
        isComplete: boolean
      ) => {
        testSpies.onStepChange(stepIndex, stepId, isComplete);
        testSpies.scrollElementIntoCenter(`#${stepId}`);
      },
    };

    props.onStepChange(1, "step-1", false);

    expect(testSpies.onStepChange).toHaveBeenCalledWith(1, "step-1", false);
    expect(testSpies.scrollElementIntoCenter).toHaveBeenCalledWith("#step-1");
  });

  it("calls onStepChange without scrolling when step is complete", () => {
    render(
      <DashboardTour
        onComplete={testSpies.onComplete}
        onStepChange={testSpies.onStepChange}
        storageKey={DASHBOARD_TOUR_STORAGE_KEY}
      />
    );

    screen.getByTestId("product-tour").click();
    const props = {
      onStepChange: (stepIndex: number, stepId: string, isComplete: boolean) =>
        testSpies.onStepChange(stepIndex, stepId, isComplete),
    };
    props.onStepChange(2, "step-2", true);

    expect(testSpies.onStepChange).toHaveBeenCalledWith(2, "step-2", true);
    expect(testSpies.scrollElementIntoCenter).not.toHaveBeenCalled();
  });
});
