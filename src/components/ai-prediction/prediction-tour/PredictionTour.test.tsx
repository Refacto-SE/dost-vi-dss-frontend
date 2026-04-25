/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import { PredictionTour, PREDICTION_TOUR_STORAGE_KEY } from "./PredictionTour";
import { ProductTourProps } from "@/types/product-tour";

let lastProductTourProps: ProductTourProps | undefined;

vi.mock("@/components/product-tour/ProductTour", () => ({
  ProductTour: (props: ProductTourProps) => {
    lastProductTourProps = props;
    return <div data-testid="product-tour" />;
  },
}));

describe("PredictionTour", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(performance.now());
      return 0;
    });
    window.scrollTo = vi.fn();
    lastProductTourProps = undefined;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders ProductTour with correct steps and storage key", () => {
    render(
      <PredictionTour
        onComplete={vi.fn()}
        onStepChange={vi.fn()}
        storageKey={PREDICTION_TOUR_STORAGE_KEY}
      />
    );

    expect(lastProductTourProps).toBeDefined();
    expect(lastProductTourProps!.steps).toHaveLength(4);
    expect(lastProductTourProps!.storageKey).toBe(PREDICTION_TOUR_STORAGE_KEY);
  });

  it("scrolls element into center when step changes and is not complete", () => {
    const onStepChange = vi.fn();

    const dummy = document.createElement("div");
    dummy.id = "prediction-proj-selector";
    dummy.getBoundingClientRect = () => ({ top: 100, height: 20 }) as DOMRect;
    document.body.appendChild(dummy);

    render(
      <PredictionTour
        onComplete={vi.fn()}
        onStepChange={onStepChange}
        storageKey="test-key"
      />
    );

    lastProductTourProps!.onStepChange?.(0, "prediction-proj-selector", false);

    expect(window.scrollTo).toHaveBeenCalled();
    expect(onStepChange).toHaveBeenCalledWith(
      0,
      "prediction-proj-selector",
      false
    );

    document.body.removeChild(dummy);
  });

  it("does not scroll when step is complete", () => {
    const onStepChange = vi.fn();
    render(
      <PredictionTour
        onComplete={vi.fn()}
        onStepChange={onStepChange}
        storageKey="test-key"
      />
    );

    lastProductTourProps!.onStepChange?.(2, "prediction-eval-feedback", true);

    expect(window.scrollTo).not.toHaveBeenCalled();
    expect(onStepChange).toHaveBeenCalledWith(
      2,
      "prediction-eval-feedback",
      true
    );
  });
});
