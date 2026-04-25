"use client";

import { useCallback } from "react";
import { ProductTour } from "@/components/product-tour";
import type { ProductTourProps, TourStep } from "@/types/product-tour";

export const predictionTourSteps: TourStep[] = [
  {
    id: "prediction-proj-selector",
    title: "Choose a project to review",
    description:
      "Use this dropdown to access the five most recently analyzed projects and view their prediction outcomes.",
    target: "#prediction-proj-selector",
    position: "bottom",
  },
  {
    id: "prediction-proj-summary",
    title: "Check project details",
    description:
      "This section provides a concise overview of the project. You can edit the summary if corrections are needed.",
    target: "#prediction-proj-summary",
    position: "left",
  },
  {
    id: "prediction-eval-feedback",
    title: "Provide feedback",
    description:
      "If you have concerns about the prediction, factor contributions, or analysis results, submit feedback to help refine the system.",
    target: "#prediction-eval-feedback",
    position: "top",
  },
  {
    id: "prediction-export-nav",
    title: "Quick navigation and export",
    description:
      "Use these buttons to jump directly to recommendations or the upload page, and export prediction results when needed.",
    target: "#prediction-export-nav",
    position: "top",
  },
];

export function getVerticalScrollParent(
  element: HTMLElement
): HTMLElement | null {
  let parent: HTMLElement | null = element.parentElement;
  while (parent && parent !== document.body) {
    const { overflowY } = getComputedStyle(parent);
    if (
      (overflowY === "auto" ||
        overflowY === "scroll" ||
        overflowY === "overlay") &&
      parent.scrollHeight > parent.clientHeight + 1
    ) {
      return parent;
    }
    parent = parent.parentElement;
  }
  return null;
}

export const SCROLL_STYLE = `
  body.tour-is-scrolling .z-100,
  body.tour-is-scrolling .z-106 {
    transition: none !important;
  }
`;

export function scrollElementIntoCenter(selector: string) {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const scroller = getVerticalScrollParent(el);

  document.body.classList.add("tour-is-scrolling");
  let scrollTimeout: ReturnType<typeof setTimeout>;
  const onScroll = () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      document.body.classList.remove("tour-is-scrolling");
      window.removeEventListener("scroll", onScroll, true);
    }, 150);
  };
  window.addEventListener("scroll", onScroll, true);

  if (scroller) {
    const sRect = scroller.getBoundingClientRect();
    const elementTopInContent = scroller.scrollTop + (rect.top - sRect.top);
    const elementCenter = elementTopInContent + rect.height / 2;
    const maxScroll = Math.max(
      0,
      scroller.scrollHeight - scroller.clientHeight
    );
    const targetTop = Math.min(
      maxScroll,
      Math.max(0, elementCenter - scroller.clientHeight / 2)
    );
    scroller.scrollTo({ top: targetTop, behavior: "smooth" });
    return;
  }

  const elementCenterY = rect.top + rect.height / 2 + window.scrollY;
  const targetY = Math.max(0, elementCenterY - window.innerHeight / 2);
  window.scrollTo({ top: targetY, behavior: "smooth" });
}

export type PredictionTourProps = Pick<
  ProductTourProps,
  "onComplete" | "onStepChange" | "storageKey"
>;

export function PredictionTour({
  onComplete,
  onStepChange,
  storageKey,
}: PredictionTourProps) {
  const handleStepChange = useCallback(
    (stepIndex: number, stepId: string, isComplete: boolean) => {
      if (!isComplete) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scrollElementIntoCenter(`#${stepId}`);
          });
        });
      }

      onStepChange?.(stepIndex, stepId, isComplete);
    },
    [onStepChange]
  );

  return (
    <>
      <style>{SCROLL_STYLE}</style>
      <ProductTour
        steps={predictionTourSteps}
        onComplete={onComplete}
        onStepChange={handleStepChange}
        storageKey={storageKey}
      />
    </>
  );
}

export const PREDICTION_TOUR_STORAGE_KEY =
  "dss-product-tour-prediction-completed";
