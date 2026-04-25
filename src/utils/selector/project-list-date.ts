import type { ProjectMinimal } from "@/types/evaluation";

export function formatProjectListInstant(iso: string | undefined): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const dateStr = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  const timeStr = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `${dateStr} ${timeStr}`;
}

export function projectListSublineDate(project: ProjectMinimal): string {
  if (project.evaluated_at) {
    const fromEval = formatProjectListInstant(project.evaluated_at);
    if (fromEval) return fromEval;
  }
  return formatProjectListInstant(project.created_at);
}
