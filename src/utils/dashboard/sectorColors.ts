export function getSectorColor(success: number): string {
  if (success >= 83) return "#10b981";
  if (success >= 75) return "#0033A0";
  if (success >= 68) return "#FCD116";
  return "#CE1126";
}
