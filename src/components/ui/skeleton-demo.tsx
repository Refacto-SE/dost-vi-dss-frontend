import React from "react";
import { SkeletonBlock } from "./skeleton";

export function SkeletonDemo() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-8">
      <div className="w-full max-w-2xl px-4 space-y-6">
        <SkeletonBlock rows={1} rowHeight="h-8" className="w-1/3" />
        <SkeletonBlock rows={1} rowHeight="h-6" className="w-1/2" />
        <SkeletonBlock rows={2} rowHeight="h-12" />
        <SkeletonBlock rows={1} rowHeight="h-12" className="w-full" />
      </div>
    </div>
  );
}
