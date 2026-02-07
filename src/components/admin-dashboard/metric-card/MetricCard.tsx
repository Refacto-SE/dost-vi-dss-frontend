import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  icon: LucideIcon;
  value: string | number;
  change: string | number;
  changeText: string;
  iconColor?: string;
  bgColor?: string;
}

export function MetricCard({
  title,
  icon: Icon,
  value,
  change,
  changeText,
  iconColor = "text-[#0033A0]",
  bgColor = "bg-blue-50",
}: MetricCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">{title}</CardTitle>
          <div
            className={`w-12 h-12 rounded-full ${bgColor} flex items-center justify-center`}
          >
            <Icon className={`w-6 h-6 ${iconColor}`} />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className=" text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">
          <span className="text-green-600">+{change}</span> {changeText}
        </p>
      </CardContent>
    </Card>
  );
}
