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
      subtitle: `Active users`,
      icon: Users,
      iconBgClass: "bg-gradient-to-br from-blue-500 to-indigo-500",
    },
    {
      key: "administrators",
      label: "Administrators",
      value: adminCount,
      subtitle: "System admins",
      icon: ShieldCheck,
      iconBgClass: "bg-gradient-to-br from-rose-500 to-red-500",
    },
    {
      key: "evaluators",
      label: "Evaluators",
      value: evaluatorCount,
      subtitle: "Active evaluators",
      icon: ClipboardCheck,
      iconBgClass: "bg-gradient-to-br from-emerald-500 to-green-500",
    },
    {
      key: "totalEvaluations",
      label: "Total Evaluations",
      value: totalEvaluations,
      subtitle: "All-time count",
      icon: BarChart3,
      iconBgClass: "bg-gradient-to-br from-violet-500 to-purple-500",
    },
  ] as const;

  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.key} className="flex items-center gap-4 p-6 lg:p-7">
              <div
                className={[
                  "flex h-12 w-12 items-center justify-center rounded-xl",
                  "shadow-sm ring-1 ring-black/5",
                  stat.iconBgClass,
                ].join(" ")}
              >
                <Icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <div className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  {stat.label}
                </div>
                <div className="mt-1 text-4xl font-semibold leading-none text-foreground">
                  {isLoading ? (
                    <Skeleton className="h-10 w-10" />
                  ) : (
                    stat.value.toLocaleString()
                  )}
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  {stat.subtitle}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
