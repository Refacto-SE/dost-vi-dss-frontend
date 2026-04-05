export type SuccessLabel = "High" | "Medium" | "Low";

export const SUCCESS_LABEL_RANK: Record<SuccessLabel, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
};

export const SUCCESS_LABEL_BADGE_CLASSES: Record<SuccessLabel, string> = {
  High: "bg-green-100 text-green-800 border-green-200",
  Medium: "bg-amber-100 text-amber-800 border-amber-200",
  Low: "bg-red-100 text-red-800 border-red-200",
};
