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
        style={style}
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
  rowGap = "space-y-2",
  className,
}) => {
  return (
    <div className={cn(rowGap, className)}>
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className={`bg-gray-200 dark:bg-gray-700 rounded ${rowHeight}`}
        />
      ))}
    </div>
  );
};
