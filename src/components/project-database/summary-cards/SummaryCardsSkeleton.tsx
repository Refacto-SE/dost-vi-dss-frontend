import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function SummaryCardsSkeleton() {
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[
        {
          bg: "bg-primary/20",
          skeleton: "bg-primary/40",
          icon: "bg-primary/40",
        },
        {
          bg: "bg-emerald-100",
          skeleton: "bg-emerald-200",
          icon: "bg-emerald-200",
        },
        { bg: "bg-amber-100", skeleton: "bg-amber-200", icon: "bg-amber-200" },
        {
          bg: "bg-destructive/20",
          skeleton: "bg-destructive/40",
          icon: "bg-destructive/40",
        },
      ].map((config, i) => (
        <Card
          key={i}
          className={cn(
            "h-20 border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm",
            config.bg
          )}
        >
          <CardContent className="p-3 h-full">
            <div className="flex items-center justify-between h-full">
              <div>
                <Skeleton className={cn("h-8 w-12 mb-1", config.skeleton)} />
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className={cn("h-10 w-10 rounded-full", config.icon)} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
