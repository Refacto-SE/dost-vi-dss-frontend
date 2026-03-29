"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { ProductTour } from "@/components/product-tour";
import { PROJECT_DATABASE_TOUR_STORAGE_KEY } from "@/constant/project-database";
import type { TourStep } from "@/types/product-tour";

export type ProjectDatabaseTourProps = {
  syncActiveStepId?: (stepId: string | null) => void;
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
    id: "row-actions",
    title: "Project menu",
    description:
      "Open the project menu to export that project as PDF or delete it.",
    target: '[data-tour="project-database-row-actions"]',
    position: "top",
  },
];

export function ProjectDatabaseTour({
  syncActiveStepId,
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

  if (!tourNotCompleted) return null;

  return (
    <ProductTour
      steps={PROJECT_DATABASE_TOUR_STEPS}
      storageKey={PROJECT_DATABASE_TOUR_STORAGE_KEY}
      onStepChange={handleStepChange}
      onComplete={handleComplete}
    />
  );
}
