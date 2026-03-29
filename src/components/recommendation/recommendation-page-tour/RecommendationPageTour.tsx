"use client";

import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { ProductTour } from "@/components/product-tour";
import { TourStep } from "@/types/product-tour";

const SPOTLIGHT_DIM_FIX_STYLE_ID = "recommendation-page-tour-spotlight-dim-fix";

/** Scoped CSS: four-panel spotlight dims use independent transitions and can gap when rects jump (e.g. steps 3↔4). */
const SPOTLIGHT_DIM_FIX_CSS = `
html[data-recommendation-page-tour="true"] div.fixed.z-100[class*="bg-black"] {
  transition: none !important;
}
`;

const RESIZE_POLL_MS = 16;
const RESIZE_POLL_DURATION_MS = 650;

const TOUR_STEPS: TourStep[] = [
  {
    id: "project-selector",
    title: "Select a Project",
    description:
      "Use this dropdown to switch between your evaluated project proposals to view their specific recommendations.",
    target: ".tour-project-selector",
    position: "bottom",
  },
  {
    id: "recommendation-cards",
    title: "View Recommendations",
    description:
      "Here are the AI-generated recommendations. Click on any card to expand it and see detailed action items and insights.",
    target: ".tour-reco-card",
    position: "top",
  },
  {
    id: "edit-recommendation",
    title: "Edit Details",
    description:
      "Click the edit icon to customize the recommendation's title, description, or impact level to better suit your needs.",
    target: ".tour-reco-edit",
    position: "left",
  },
  {
    id: "ai-insights",
    title: "AI Insights",
    description:
      "Review comprehensive AI-generated summaries and insights about the selected project and its recommendations.",
    target: ".tour-ai-insights",
    position: "top",
  },
  {
    id: "actions",
    title: "Export & Navigate",
    description:
      "Export the full recommendation results to PDF or easily navigate back to the predictions page.",
    target: ".tour-actions",
    position: "top",
  },
];

interface RecommendationPageTourProps {
  isReady: boolean;
}

export function RecommendationPageTour({
  isReady,
}: RecommendationPageTourProps) {
  const [runTour, setRunTour] = useState(false);
  const resizePollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isReady) return;

    // Check if tour has been completed before
    const hasSeenTour = localStorage.getItem(
      "recommendation-page-tour-completed"
    );
    if (!hasSeenTour) {
      // Small delay to ensure all animations and DOM updates are complete
      const timer = setTimeout(() => {
        setRunTour(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isReady]);

  useLayoutEffect(() => {
    if (!runTour) return;

    const root = document.documentElement;
    root.setAttribute("data-recommendation-page-tour", "true");

    let styleEl = document.getElementById(
      SPOTLIGHT_DIM_FIX_STYLE_ID
    ) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = SPOTLIGHT_DIM_FIX_STYLE_ID;
      styleEl.textContent = SPOTLIGHT_DIM_FIX_CSS;
      document.head.appendChild(styleEl);
    }

    return () => {
      root.removeAttribute("data-recommendation-page-tour");
      styleEl?.remove();
    };
  }, [runTour]);

  useEffect(() => {
    return () => {
      if (resizePollRef.current) {
        clearInterval(resizePollRef.current);
        resizePollRef.current = null;
      }
    };
  }, []);

  const handleComplete = () => {
    setRunTour(false);
  };

  const handleStepChange = (
    stepIndex: number,
    _stepId: string,
    isComplete?: boolean
  ) => {
    if (isComplete) return;

    if (resizePollRef.current) {
      clearInterval(resizePollRef.current);
      resizePollRef.current = null;
    }

    // Scroll for step 3 (Edit Details), step 4 (AI Insights) and step 5 (Export & Navigate)
    if (stepIndex >= 2) {
      const step = TOUR_STEPS[stepIndex];
      if (step) {
        const element = document.querySelector(step.target);
        if (element) {
          requestAnimationFrame(() => {
            element.scrollIntoView({
              behavior: "auto",
              block: "center",
            });
          });

          // Nested scroll containers don't always fire window scroll; poll resize so ProductTour's highlight stays in sync.
          const start = Date.now();
          resizePollRef.current = setInterval(() => {
            window.dispatchEvent(new Event("resize"));
            if (Date.now() - start >= RESIZE_POLL_DURATION_MS) {
              if (resizePollRef.current) {
                clearInterval(resizePollRef.current);
                resizePollRef.current = null;
              }
              window.dispatchEvent(new Event("resize"));
            }
          }, RESIZE_POLL_MS);
        }
      }
    }
  };

  if (!runTour) return null;

  return (
    <ProductTour
      steps={TOUR_STEPS}
      onComplete={handleComplete}
      onStepChange={handleStepChange}
      storageKey="recommendation-page-tour-completed"
    />
  );
}
