"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function ProjectSkeleton() {
  return (
    <div
      className="border rounded-xl p-4 hover:shadow-md transition-shadow"
      aria-busy="true"
      aria-label="Loading project"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="mb-2">
            <div className="flex items-center gap-2 mb-1">
              <Skeleton className="h-6 w-64" />
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
            <Skeleton className="h-4 w-40" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-3">
            {/* Sector */}
            <div className="flex items-center gap-2">
              <Skeleton className="h-8 w-14 rounded-full shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <Skeleton className="h-3 w-14" />
                <Skeleton className="h-4 w-20" />
              </div>
            </div>

            {/* Budget */}
            <div className="flex items-center gap-2">
              <Skeleton className="h-8 w-14 rounded-full shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <Skeleton className="h-3 w-14" />
                <Skeleton className="h-4 w-20" />
              </div>
            </div>

            {/* Success Rate */}
            <div className="flex items-center gap-2">
              <Skeleton className="h-8 w-8 rounded-full shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-4 w-12" />
              </div>
            </div>

            {/* Last Updated */}
            <div className="flex items-center gap-2">
              <Skeleton className="h-8 w-8 rounded-full shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-4 w-16" />
              </div>
            </div>

            {/* Project Status select */}
            <div className="space-y-1">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-5 w-full rounded-md" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-28 rounded-md" />
        </div>
      </div>
    </div>
  );
}
