import { ItemSkeleton } from "@/components/project-database/project-list-item/item-skeleton";

interface ProjectListSkeletonProps {
  items?: number;
}

export function ProjectListSkeleton({ items = 3 }: ProjectListSkeletonProps) {
  return (
    <div className="space-y-3 -mt-4">
      {[...Array(items)].map((_, i) => (
        <ItemSkeleton key={i} />
      ))}
    </div>
  );
}
