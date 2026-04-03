"use client";

import { useLayoutEffect } from "react";
import { PROJECT_DATABASE_TOUR_STEPS } from "@/constant/project-database";

/** Scrolls the active tour target into view (forward and Previous). */
export function ProjectDatabaseRowTourStepsScrollSync({
  activeStepId,
}: {
  activeStepId: string | null;
}) {
  useLayoutEffect(() => {
    if (!activeStepId) return;

    const selector = PROJECT_DATABASE_TOUR_STEPS.find(
      (step) => step.id === activeStepId
    )?.target;
    if (!selector) return;

    const el = document.querySelector(selector);
    if (!(el instanceof HTMLElement)) return;

    const run = () => {
      el.scrollIntoView({
        block: "center",
        inline: "nearest",
        behavior: "auto",
      });
    };

    requestAnimationFrame(run);
  }, [activeStepId]);

  return null;
}
