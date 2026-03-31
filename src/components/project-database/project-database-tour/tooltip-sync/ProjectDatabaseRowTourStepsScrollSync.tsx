"use client";

import { useLayoutEffect } from "react";
import {
  PROJECT_DATABASE_TOUR_STEP_ROW_ACTIONS,
  PROJECT_DATABASE_TOUR_STEP_ROW_STATUS,
} from "@/constant/project-database";

/** Step id → spotlight target; keep in sync with `PROJECT_DATABASE_TOUR_STEPS` in ProjectDatabaseTour. */
const PROJECT_DATABASE_TOUR_STEP_SELECTORS: Record<string, string> = {
  search: '[data-tour="project-database-search"]',
  "status-filter": '[data-tour="project-database-summary"]',
  "export-all": '[data-tour="project-database-export"]',
  [PROJECT_DATABASE_TOUR_STEP_ROW_STATUS]:
    '[data-tour="project-database-row-status"]',
  [PROJECT_DATABASE_TOUR_STEP_ROW_ACTIONS]:
    '[data-tour="project-database-row-actions"]',
};

/** Scrolls the active tour target into view (forward and Previous). */
export function ProjectDatabaseRowTourStepsScrollSync({
  activeStepId,
}: {
  activeStepId: string | null;
}) {
  useLayoutEffect(() => {
    if (!activeStepId) return;

    const selector = PROJECT_DATABASE_TOUR_STEP_SELECTORS[activeStepId];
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
