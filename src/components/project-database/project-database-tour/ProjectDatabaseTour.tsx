"use client";

import { useCallback, useLayoutEffect } from "react";
import { ProductTour } from "@/components/product-tour";
import { PROJECT_DATABASE_TOUR_STEPS } from "@/constant/project-database";
import { useOnboardingTour } from "@/hooks/useOnboardingTour";

const PROJECT_DATABASE_TOUR_NO_ANIM_STYLE_ID =
  "project-database-tour-no-enter-animation";

// ProductTour tooltip + spotlight use enter transitions; this page-only override removes that delay.
const PROJECT_DATABASE_TOUR_NO_ANIM_CSS = `
  div.z-120.animate-in {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  div.fixed.z-100[class*="bg-black/60"],
  div.fixed.z-106.rounded-lg {
    transition: none !important;
  }
`;

export type ProjectDatabaseTourProps = {
  syncActiveStepId?: (stepId: string | null) => void;
  enabled?: boolean;
};

export function ProjectDatabaseTour({
  syncActiveStepId,
  enabled = true,
}: ProjectDatabaseTourProps) {
  const { shouldShowTour, markPageTourDone } = useOnboardingTour();
  const showTour = shouldShowTour("project-database");

  const handleStepChange = useCallback(
    (_index: number, stepId: string, isComplete: boolean) => {
      syncActiveStepId?.(isComplete ? null : stepId);
    },
    [syncActiveStepId]
  );

  const handleComplete = useCallback(() => {
    syncActiveStepId?.(null);
    markPageTourDone("project-database");
  }, [syncActiveStepId, markPageTourDone]);

  useLayoutEffect(() => {
    if (!enabled || !showTour) return;
    if (document.getElementById(PROJECT_DATABASE_TOUR_NO_ANIM_STYLE_ID)) {
      return;
    }
    const el = document.createElement("style");
    el.id = PROJECT_DATABASE_TOUR_NO_ANIM_STYLE_ID;
    el.textContent = PROJECT_DATABASE_TOUR_NO_ANIM_CSS;
    document.head.appendChild(el);
    return () => {
      document.getElementById(PROJECT_DATABASE_TOUR_NO_ANIM_STYLE_ID)?.remove();
    };
  }, [enabled, showTour]);

  if (!enabled || !showTour) return null;

  return (
    <ProductTour
      steps={PROJECT_DATABASE_TOUR_STEPS}
      onStepChange={handleStepChange}
      onComplete={handleComplete}
    />
  );
}
