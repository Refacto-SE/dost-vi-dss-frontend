"use client";

import { useState, useEffect, useRef } from "react";
import { RecommendationProductTour } from "@/components/recommendation/recommendation-page-tour/modified-product-tour/RecommendationProductTour";
import { TourStep } from "@/types/product-tour";

const RESIZE_POLL_MS = 16;
const RESIZE_POLL_DURATION_MS = 650;

const TOUR_STEPS: TourStep[] = [
  {
    id: "project-selector",
    title: "Select a Project",
    description: "Choose a project to see its recommendations.",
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

const TOUR_COMPLETED_KEY = "recommendation-page-tour-completed";

export function RecommendationPageTour({
  isReady,
}: RecommendationPageTourProps) {
  const [runTour, setRunTour] = useState(false);
  const resizePollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isReady) return;

    // First-time on this device: skip if they already finished or skipped the tour
    const hasCompletedTour = localStorage.getItem(TOUR_COMPLETED_KEY);
    if (hasCompletedTour) return;

    const timer = setTimeout(() => {
      setRunTour(true);
    }, 500);
    return () => clearTimeout(timer);
  }, [isReady]);

  const showTour = isReady && runTour;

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
    if (resizePollRef.current) {
      clearInterval(resizePollRef.current);
      resizePollRef.current = null;
    }

    if (isComplete) return;

    // Scroll for step 3 (Edit Details), step 4 (AI Insights) and step 5 (Export & Navigate)
    if (stepIndex >= 2) {
      const step = TOUR_STEPS[stepIndex];
      if (step) {
        const element = document.querySelector(step.target);
        if (element) {
          // Synchronous scroll so RecommendationProductTour measures after scroll.
          element.scrollIntoView({
            behavior: "auto",
            block: "center",
          });

          // Nested scroll containers don't always fire window scroll; poll resize so the highlight stays in sync.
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

  if (!showTour) return null;

  return (
    <RecommendationProductTour
      steps={TOUR_STEPS}
      onComplete={handleComplete}
      onStepChange={handleStepChange}
      storageKey={TOUR_COMPLETED_KEY}
    />
  );
}
