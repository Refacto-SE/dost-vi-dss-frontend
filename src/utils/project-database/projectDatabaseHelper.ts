import React from "react";

export const getSuccessRateColor = (rate: number): string => {
  if (rate >= 70) return "text-green-600";
  if (rate >= 40) return "text-[#FCD116]";
  return "text-[#CE1126]";
};

// formats a number as PHP currency (₱)
export function formatPhpCurrency(value: number): string {
  try {
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `₱${Math.round(value).toLocaleString()}`;
  }
}

// formats a date string to a readable format (e.g., Jan 31, 2026).
export function formatDate(value?: string): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

// Lightweight numeric loader used in summary cards.
export function CountValue({
  value,
  isLoading,
  skeletonClassName,
}: {
  value: number;
  isLoading: boolean;
  skeletonClassName: string;
}) {
  const widthCh = Math.max(String(value).length, 1);

  return React.createElement(
    "span",
    {
      className: "inline-block tabular-nums",
      style: { minWidth: `${widthCh}ch` },
      "aria-live": "polite",
      "aria-busy": isLoading,
    },
    isLoading
      ? React.createElement("span", {
          className: `inline-block rounded-sm animate-pulse ${skeletonClassName}`,
          style: { width: `${widthCh}ch`, height: "1em" },
        })
      : value
  );
}
