import React from "react";
import { cn } from "@/src/lib/utils";

type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, style, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "animate-pulse rounded-md bg-gray-200 dark:bg-gray-700",
          className
        )}
        style={{ backgroundColor: "#e0e0e0", ...style }}
        {...props}
      />
    );
  }
);
Skeleton.displayName = "Skeleton";

export { Skeleton };

interface SkeletonBlockProps {
  rows: number;
  rowHeight?: string;
  rowGap?: string;
  className?: string;
}

export const SkeletonBlock: React.FC<SkeletonBlockProps> = ({
  rows,
  rowHeight = "h-4",
  rowGap = "gap-2",
  className,
}) => {
  return (
    <div className={`space-y-${rowGap} ${className}`}>
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className={`bg-gray-200 dark:bg-gray-700 rounded ${rowHeight}`}
        />
      ))}
    </div>
  );
};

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
