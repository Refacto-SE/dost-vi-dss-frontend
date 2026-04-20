/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const testSpies = vi.hoisted(() => ({
  productTour: vi.fn(),
}));

vi.mock("@/components/product-tour", () => ({
  ProductTour: (props: {
    steps: Array<{ id: string }>;
    storageKey?: string;
    onComplete?: () => void;
    onStepChange?: (
      stepIndex: number,
      stepId: string,
      isComplete: boolean
    ) => void;
  }) => {
    testSpies.productTour(props);
    return (
      <div data-testid="product-tour">
        <button type="button" onClick={() => props.onComplete?.()}>
          complete-tour
        </button>
        <button
          type="button"
          onClick={() => props.onStepChange?.(2, "submit", false)}
        >
          submit-step
        </button>
      </div>
    );
  },
}));

import { UPLOAD_PAGE_TOUR_STORAGE_KEY, UploadPageTour } from "./UploadPageTour";

function setupScrollableSubmitButton() {
  const scroller = document.createElement("div");
  scroller.style.overflowY = "auto";
  Object.defineProperty(scroller, "scrollHeight", {
    value: 1000,
    configurable: true,
  });
  Object.defineProperty(scroller, "clientHeight", {
    value: 200,
    configurable: true,
  });
  Object.defineProperty(scroller, "scrollTop", {
    value: 40,
    configurable: true,
  });

  scroller.getBoundingClientRect = () =>
    ({
      top: 100,
      bottom: 300,
      left: 0,
      right: 0,
      width: 0,
      height: 200,
      x: 0,
      y: 100,
      toJSON: () => ({}),
    }) as DOMRect;

  const scrollTo = vi.fn();
  scroller.scrollTo = scrollTo;

  const button = document.createElement("button");
  button.dataset.tour = "upload-submit";
  button.getBoundingClientRect = () =>
    ({
      top: 300,
      bottom: 340,
      left: 0,
      right: 0,
      width: 0,
      height: 40,
      x: 0,
      y: 300,
      toJSON: () => ({}),
    }) as DOMRect;

  scroller.appendChild(button);
  document.body.appendChild(scroller);

  return { scrollTo };
}

describe("UploadPageTour", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 1;
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("passes upload tour steps and forwards onComplete", () => {
    const onComplete = vi.fn();

    render(
      <UploadPageTour
        storageKey={UPLOAD_PAGE_TOUR_STORAGE_KEY}
        onComplete={onComplete}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "complete-tour" }));

    const props = testSpies.productTour.mock.calls[0]?.[0] as {
      storageKey?: string;
      steps: Array<{ id: string }>;
    };
    expect(props.storageKey).toBe(UPLOAD_PAGE_TOUR_STORAGE_KEY);
    expect(props.steps.map((step) => step.id)).toEqual([
      "proposal",
      "tna",
      "submit",
    ]);
    expect(onComplete).toHaveBeenCalled();
  });

  it("scrolls the submit button into view when the submit tour step becomes active", () => {
    const onStepChange = vi.fn();
    const onComplete = vi.fn();
    const { scrollTo } = setupScrollableSubmitButton();

    render(
      <UploadPageTour
        storageKey="upload-tour"
        onComplete={onComplete}
        onStepChange={onStepChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "submit-step" }));
    vi.runAllTimers();

    expect(scrollTo).toHaveBeenCalledWith({ top: 160, behavior: "smooth" });
    expect(onStepChange).toHaveBeenCalledWith(2, "submit", false);
    expect(document.body.classList.contains("tour-is-scrolling")).toBe(false);
  });
});
