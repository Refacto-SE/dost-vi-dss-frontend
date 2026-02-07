import { ProjectListSkeleton } from "@/components/project-database/project-list";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header skeleton */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2 mt-10">
          <Skeleton className="w-6 h-6 rounded" />
          <Skeleton className="w-48 h-10 rounded" />
        </div>
        <Skeleton className="w-96 h-4 rounded mx-auto mt-2" />
      </div>

      {/* Search card skeleton */}
      <div className="max-w-3xl mx-auto">
        <Skeleton className="h-12 rounded-lg" />
      </div>

      {/* Summary cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Skeleton key={`card-${idx}`} className="h-24 rounded-lg" />
        ))}
      </div>

      {/* Project list skeletons */}
      <ProjectListSkeleton items={5} />
    </div>
  );
}
