"use client";

import {
  useCallback,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { ProductTour } from "@/components/product-tour";
import {
  PROJECT_DATABASE_TOUR_STORAGE_KEY,
  PROJECT_DATABASE_TOUR_STEP_ROW_ACTIONS,
  PROJECT_DATABASE_TOUR_STEP_ROW_STATUS,
} from "@/constant/project-database";
import type { TourStep } from "@/types/product-tour";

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

const noopSubscribe = () => () => {};

function readTourNotCompleted(): boolean {
  try {
    return localStorage.getItem(PROJECT_DATABASE_TOUR_STORAGE_KEY) == null;
  } catch {
    return true;
  }
}

const PROJECT_DATABASE_TOUR_STEPS: TourStep[] = [
  {
    id: "search",
    title: "Search projects",
    description:
      "Find projects by title, company name, or sector. Matching rows update as you type.",
    target: '[data-tour="project-database-search"]',
    position: "bottom",
  },
  {
    id: "status-filter",
    title: "Filter by status",
    description:
      "Use these cards to filter the list: Ongoing, Graduated, Terminated, or Withdrawn. Click the same card again to clear the filter.",
    target: '[data-tour="project-database-summary"]',
    position: "bottom",
  },
  {
    id: "export-all",
    title: "Export projects",
    description:
      "Download the project database as PDF or Excel. Choose a date range, check the count, then export.",
    target: '[data-tour="project-database-export"]',
    position: "bottom",
  },
  {
    id: PROJECT_DATABASE_TOUR_STEP_ROW_STATUS,
    title: "Update project status",
    description:
      "You can change the status of a project from Ongoing to Graduated, Terminated, or Withdrawn.",
    target: '[data-tour="project-database-row-status"]',
    position: "top",
  },
  {
    id: PROJECT_DATABASE_TOUR_STEP_ROW_ACTIONS,
    title: "Project menu",
    description:
      "Open the project menu to export that project as PDF or delete it.",
    target: '[data-tour="project-database-row-actions"]',
    position: "top",
  },
];

export function ProjectDatabaseTour({
  syncActiveStepId,
  enabled = true,
}: ProjectDatabaseTourProps) {
  const [, bump] = useState(0);
  const tourNotCompleted = useSyncExternalStore(
    noopSubscribe,
    readTourNotCompleted,
    () => false
  );

  const handleStepChange = useCallback(
    (_index: number, stepId: string, isComplete: boolean) => {
      syncActiveStepId?.(isComplete ? null : stepId);
    },
    [syncActiveStepId]
  );

  const handleComplete = useCallback(() => {
    syncActiveStepId?.(null);
    bump((n) => n + 1);
  }, [syncActiveStepId]);

  useLayoutEffect(() => {
    if (!enabled || !tourNotCompleted) return;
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
  }, [enabled, tourNotCompleted]);

  if (!enabled || !tourNotCompleted) return null;

  return (
    <ProductTour
      steps={PROJECT_DATABASE_TOUR_STEPS}
      storageKey={PROJECT_DATABASE_TOUR_STORAGE_KEY}
      onStepChange={handleStepChange}
      onComplete={handleComplete}
      highlightRingTransition={false}
    />
  );
}
