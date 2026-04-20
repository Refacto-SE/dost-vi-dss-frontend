import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  icon: LucideIcon;
  value?: string | number;
  subtitle?: string;
  iconColor?: string;
  bgColor?: string;
  valueColor?: string;
  statusIndicator?: "healthy" | "degraded" | "unreachable";
  isLoading?: boolean;
}

export function MetricCard({
  title,
  icon: Icon,
  value,
  subtitle,
  iconColor = "text-[#0033A0]",
  bgColor = "bg-blue-50",
  valueColor,
  statusIndicator,
  isLoading,
}: MetricCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">{title}</CardTitle>
          <div
            className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center",
              bgColor
            )}
          >
            <Icon className={cn("w-6 h-6", iconColor)} />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2 mt-1">
            <div className="h-8 w-24 bg-muted rounded animate-pulse" />
            <div className="h-4 w-32 bg-muted rounded animate-pulse mt-2" />
          </div>
        ) : (
          <>
            <div className="flex items-center space-x-2">
              {statusIndicator && (
                <span
                  className={cn(
                    "h-3 w-3 rounded-full inline-block",
                    statusIndicator === "healthy" && "bg-green-500",
                    statusIndicator === "degraded" && "bg-amber-500",
                    statusIndicator === "unreachable" && "bg-red-500"
                  )}
                  title={statusIndicator}
                />
              )}
              <div className={cn("text-2xl font-bold", valueColor)}>
                {value}
              </div>
            </div>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
