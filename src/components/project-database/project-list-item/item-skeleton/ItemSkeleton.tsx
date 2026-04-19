import { Skeleton } from "@/components/ui/skeleton";

export function ItemSkeleton() {
  return (
    <div
      className="rounded-xl border p-4 transition-shadow hover:shadow-md"
      aria-busy="true"
      aria-label="Loading project"
    >
      <div className="mb-3 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-x-4">
        <div className="min-w-0 flex-1">
          <Skeleton className="mb-1 h-6 w-full max-w-md" />
          <Skeleton className="h-4 w-40" />
        </div>
        <div className="grid w-full max-w-full grid-cols-[1fr_auto] gap-x-2 gap-y-2 sm:flex sm:w-auto sm:shrink-0 sm:items-center sm:gap-2">
          <Skeleton className="col-start-1 row-start-1 h-6 w-24 justify-self-start rounded-full sm:order-1" />
          <Skeleton className="col-start-2 row-start-1 h-10 w-10 justify-self-end rounded-lg sm:order-3 sm:h-8 sm:w-8" />
          <Skeleton className="col-span-2 row-start-2 h-9 w-full rounded-md sm:order-2 sm:col-span-1 sm:row-start-1 sm:w-28" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-5 md:gap-4">
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-14 shrink-0 rounded-full" />
          <div className="min-w-0 flex-1 space-y-1">
            <Skeleton className="h-3 w-14" />
            <Skeleton className="h-4 w-20" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-14 shrink-0 rounded-full" />
          <div className="min-w-0 flex-1 space-y-1">
            <Skeleton className="h-3 w-14" />
            <Skeleton className="h-4 w-20" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-8 shrink-0 rounded-full" />
          <div className="min-w-0 flex-1 space-y-1">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-4 w-12" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-8 shrink-0 rounded-full" />
          <div className="min-w-0 flex-1 space-y-1">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-4 w-16" />
          </div>
        </div>

        <div className="space-y-1 sm:col-span-2 md:col-span-1">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-10 w-full rounded-md md:h-8" />
        </div>
      </div>
    </div>
  );
}
