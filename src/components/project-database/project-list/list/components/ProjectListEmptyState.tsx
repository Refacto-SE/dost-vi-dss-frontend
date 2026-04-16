import { Database, SearchX } from "lucide-react";

interface ProjectListEmptyStateProps {
  variant: "database" | "filtered";
  title: string;
  description?: string;
  clearActionLabel?: string;
  onClearAction?: () => void;
}

export function ProjectListEmptyState({
  variant,
  title,
  description,
  clearActionLabel,
  onClearAction,
}: ProjectListEmptyStateProps) {
  const isFiltered = variant === "filtered";

  return (
    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-6 py-10 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
        {isFiltered ? (
          <SearchX className="h-7 w-7 text-[#0033A0]" />
        ) : (
          <Database className="h-7 w-7 text-[#0033A0]" />
        )}
      </div>

      <p className="text-lg font-semibold tracking-tight text-slate-900">
        {title}
      </p>

      {description && (
        <p className="mt-2 text-sm text-slate-500">{description}</p>
      )}

      {onClearAction && clearActionLabel && (
        <button
          type="button"
          onClick={onClearAction}
          className="mt-5 inline-flex items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-[#0033A0] shadow-sm transition-colors hover:bg-[#0033A0]/5"
        >
          {clearActionLabel}
        </button>
      )}
    </div>
  );
}
