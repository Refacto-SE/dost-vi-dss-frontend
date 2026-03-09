export function formatBudgetNumber(
  value: string | number | undefined | null
): string {
  if (value === undefined || value === null) return "N/A";

  const trimmed = String(value).trim();
  if (!trimmed || trimmed === "N/A") return "N/A";

  const numericValue = Number(trimmed.replace(/[^\d.-]/g, ""));
  if (Number.isFinite(numericValue)) {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numericValue);
  }

  const numericPart = trimmed.replace(/[^\d.,-]/g, "");
  if (!numericPart) return trimmed.replace(/^\+/, "");

  return numericPart;
}

export function formatBudgetWithPeso(
  value: string | number | undefined | null
): string {
  const pesoSign = "\u20B1";
  if (value === undefined || value === null) return "N/A";

  const trimmed = String(value).trim();
  if (!trimmed || trimmed === "N/A") return "N/A";

  const numericValue = Number(trimmed.replace(/[^\d.-]/g, ""));
  if (Number.isFinite(numericValue)) {
    const formattedNumber = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numericValue);
    return `${pesoSign}${formattedNumber}`;
  }

  const numericPart = trimmed.replace(/[^\d.,-]/g, "");
  if (!numericPart) return `${pesoSign}${trimmed.replace(/^\+/, "")}`;

  return `${pesoSign}${numericPart}`;
}

export function formatDateString(
  dateString: string | undefined | null
): string {
  if (!dateString || dateString === "N/A") return "N/A";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function getImpactColor(impact: string): string {
  switch (impact) {
    case "Critical Impact":
      return "#991b1b"; // red-800
    case "High Impact":
      return "#9a3412"; // orange-800
    case "Medium Impact":
      return "#854d0e"; // yellow-800
    case "Low Impact":
      return "#166534"; // green-800
    default:
      return "#4b5563"; // gray-600
  }
}
