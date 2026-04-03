"use client";

import { useCallback } from "react";
import { ProductTour } from "@/components/product-tour";
import type { ProductTourProps } from "@/types/product-tour";
import type { TourStep } from "@/types/product-tour";

const SUBMIT_BUTTON_SELECTOR = '[data-tour="upload-submit"]';

const uploadPageTourSteps: TourStep[] = [
  {
    id: "proposal",
    title: "Upload your project proposal",
    description:
      "Click or tap this area to choose your project proposal. Pick a PDF or DOCX file.",
    target: 'label[for="proposal-upload"]',
    position: "bottom",
  },
  {
    id: "tna",
    title: "Upload your TNA report",
    description:
      "Upload your Technical Needs Assessment (TNA) report here, also as PDF or DOCX.",
    target: 'label[for="tna-upload"]',
    position: "bottom",
  },
  {
    id: "submit",
    title: "Submit for AI analysis",
    description:
      "After both files are valid, click here to upload and start AI analysis.",
    target: SUBMIT_BUTTON_SELECTOR,
    position: "top",
  },
];

function getVerticalScrollParent(element: HTMLElement): HTMLElement | null {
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

// Active only while this tour component is mounted.
const UPLOAD_PAGE_TOUR_BODY_STYLES = `
  body.tour-is-scrolling .z-100,
  body.tour-is-scrolling .z-106 {
    transition: none !important;
  }
  /* Dim mask: no fade/slide on show. */
  body > div.fixed.z-100.pointer-events-auto {
    transition: none !important;
  }
  /* Highlight ring: snap to target immediately (SpotlightOverlay uses transition-all duration-300). */
  body > div.fixed.z-106 {
    transition: none !important;
  }
`;

// Smoothly centers the submit button in the scrollable area (e.g. app `main`).
function scrollSubmitButtonIntoView() {
  const el = document.querySelector<HTMLElement>(SUBMIT_BUTTON_SELECTOR);
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const scroller = getVerticalScrollParent(el);

  document.body.classList.add("tour-is-scrolling");
  let scrollTimeout: ReturnType<typeof setTimeout> | undefined;
  const cleanup = () => {
    if (scrollTimeout !== undefined) {
      clearTimeout(scrollTimeout);
      scrollTimeout = undefined;
    }
    document.body.classList.remove("tour-is-scrolling");
    window.removeEventListener("scroll", onScroll, true);
  };
  const onScroll = () => {
    if (scrollTimeout !== undefined) {
      clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(() => {
      cleanup();
    }, 150);
  };
  window.addEventListener("scroll", onScroll, true);
  // Fallback cleanup if no scroll events fire
  scrollTimeout = setTimeout(() => {
    cleanup();
  }, 500);

  if (scroller) {
    const sRect = scroller.getBoundingClientRect();
    const buttonTopInContent = scroller.scrollTop + (rect.top - sRect.top);
    const buttonCenter = buttonTopInContent + rect.height / 2;
    const maxScroll = Math.max(
      0,
      scroller.scrollHeight - scroller.clientHeight
    );
    const targetTop = Math.min(
      maxScroll,
      Math.max(0, buttonCenter - scroller.clientHeight / 2)
    );
    scroller.scrollTo({ top: targetTop, behavior: "smooth" });
    return;
  }

  const elementCenterY = rect.top + rect.height / 2 + window.scrollY;
  const targetY = Math.max(0, elementCenterY - window.innerHeight / 2);
  window.scrollTo({ top: targetY, behavior: "smooth" });
}

export type UploadPageTourProps = Pick<
  ProductTourProps,
  "onComplete" | "onStepChange" | "storageKey"
>;

export function UploadPageTour({
  onComplete,
  onStepChange,
  storageKey,
}: UploadPageTourProps) {
  const handleStepChange = useCallback(
    (stepIndex: number, stepId: string, isComplete: boolean) => {
      if (stepId === "submit" && !isComplete) {
        // Run after layout so the spotlight can measure, then scroll the button into view.
        requestAnimationFrame(() => {
          requestAnimationFrame(scrollSubmitButtonIntoView);
        });
      }
      onStepChange?.(stepIndex, stepId, isComplete);
    },
    [onStepChange]
  );

  return (
    <>
      <style>{UPLOAD_PAGE_TOUR_BODY_STYLES}</style>
      <ProductTour
        steps={uploadPageTourSteps}
        onComplete={onComplete}
        onStepChange={handleStepChange}
        storageKey={storageKey}
      />
    </>
  );
}

export const UPLOAD_PAGE_TOUR_STORAGE_KEY =
  "dss-product-tour-upload-page-completed";
