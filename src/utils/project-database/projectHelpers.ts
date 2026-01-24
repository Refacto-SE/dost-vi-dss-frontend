export const getSuccessRateColor = (rate: number): string => {
  if (rate >= 70) return "text-green-600";
  if (rate >= 40) return "text-accent";
  return "text-destructive";
};

export const classificationLabels = {
  ongoing: "Ongoing",
  graduated: "Graduated",
  terminated: "Terminated",
  withdrawn: "Withdrawn",
} as const;
