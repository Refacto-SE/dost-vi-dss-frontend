import type { TourStep } from "@/types/product-tour";
import {
  PROJECT_DATABASE_TOUR_STEP_EXPORT_ALL,
  PROJECT_DATABASE_TOUR_STEP_ROW_ACTIONS,
  PROJECT_DATABASE_TOUR_STEP_ROW_STATUS,
} from "./productTour.constants";

/** Single source of truth for project-database ProductTour steps (ids, targets, copy). */
export const PROJECT_DATABASE_TOUR_STEPS: TourStep[] = [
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
    id: PROJECT_DATABASE_TOUR_STEP_EXPORT_ALL,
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
