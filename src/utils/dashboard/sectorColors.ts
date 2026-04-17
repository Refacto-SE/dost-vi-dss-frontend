export function getSectorColor(success: number): string {
  if (success >= 83) return "var(--status-success)";
  if (success >= 75) return "var(--primary)";
  if (success >= 68) return "var(--status-moderate)";
  return "var(--status-needs-revision)";
}
