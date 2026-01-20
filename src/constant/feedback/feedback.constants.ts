export const FEEDBACK_CATEGORIES = [
  {
    id: "missing-critical-recommendation",
    label: "Missing critical recommendation",
  },
  {
    id: "incorrect-priority-timeline",
    label: "Incorrect priority or unrealistic timeline",
  },
  {
    id: "impractical-infeasible",
    label: "Impractical or infeasible suggestion",
  },
  {
    id: "missing-cost-resource",
    label: "Missing cost or resource considerations",
  },
  {
    id: "better-alternative-available",
    label: "Better alternative approach available",
  },
  {
    id: "regulatory-compliance-concerns",
    label: "Regulatory or compliance concerns overlooked",
  },
  {
    id: "lacks-local-context",
    label: "Lacks Philippine/local context or cultural considerations",
  },
  {
    id: "redundant-overlapping",
    label: "Redundant or overlapping with other recommendations",
  },
] as const;

export type FeedbackCategoryId =
  | (typeof FEEDBACK_CATEGORIES)[number]["id"]
  | "others";
