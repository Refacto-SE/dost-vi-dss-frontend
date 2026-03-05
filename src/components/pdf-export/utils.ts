export function formatBudgetWithPeso(value: string): string {
  const pesoSign = "\u20B1";
  const trimmed = value.trim();
  if (!trimmed || trimmed === "N/A") return "N/A";

  const numericPart = trimmed.replace(/[^\d.,]/g, "");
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
