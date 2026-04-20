import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart3, ClipboardCheck, ShieldCheck, Users } from "lucide-react";

export interface UserStatsCardsProps {
  totalUsers: number;
  adminCount: number;
  evaluatorCount: number;
  totalEvaluations: number;
  isLoading?: boolean;
}

export function UserStatsCards({
  totalUsers,
  adminCount,
  evaluatorCount,
  totalEvaluations,
  isLoading = false,
}: UserStatsCardsProps) {
  const stats = [
    {
      key: "totalUsers",
      label: "Total Users",
      value: totalUsers,
      icon: Users,
      iconBgClass: "bg-gradient-to-br from-blue-500 to-indigo-500",
    },
    {
      key: "administrators",
      label: "Administrators",
      value: adminCount,
      icon: ShieldCheck,
      iconBgClass: "bg-gradient-to-br from-rose-500 to-red-500",
    },
    {
      key: "evaluators",
      label: "Evaluators",
      value: evaluatorCount,
      icon: ClipboardCheck,
      iconBgClass: "bg-gradient-to-br from-emerald-500 to-green-500",
    },
    {
      key: "totalEvaluations",
      label: "Total Evaluations",
      value: totalEvaluations,
      icon: BarChart3,
      iconBgClass: "bg-gradient-to-br from-violet-500 to-purple-500",
    },
  ] as const;

  return (
    <Card className="min-w-0 overflow-hidden border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
      <div className="grid min-w-0 grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.key}
              className="flex min-w-0 items-center gap-3 px-2 py-1 lg:px-5 lg:py-2"
            >
              <div
                className={[
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                  "shadow-sm ring-1 ring-black/5",
                  stat.iconBgClass,
                ].join(" ")}
              >
                <Icon className="h-4 w-4 text-white" aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <div className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-xl font-semibold leading-none text-foreground">
                  {isLoading ? (
                    <Skeleton className="h-6 w-6 rounded-sm" />
                  ) : (
                    stat.value.toLocaleString()
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
