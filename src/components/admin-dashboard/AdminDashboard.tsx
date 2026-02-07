import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Users, Brain, Activity } from "lucide-react";
import { MetricCard } from "./metric-card";
import { ModelPerformanceCard } from "./model-performance-card";

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

export function AdminDashboard({}: AdminDashboardProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="mt-7 text-2xl font-bold text-[#0033A0]">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          System-wide overview and management controls
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <MetricCard
          title="Total Users"
          icon={Users}
          value="12"
          change="2"
          changeText="this month"
          iconColor="text-blue-500"
          bgColor="bg-blue-50"
        />

        <MetricCard
          title="Model Accuracy"
          icon={Brain}
          value="94.2%"
          change="2.1%"
          changeText="from last update"
          iconColor="text-red-500"
          bgColor="bg-red-50"
        />

        <MetricCard
          title="System Health"
          icon={Activity}
          value="Excellent"
          change=""
          changeText="All systems operational"
          iconColor="text-green-500"
          bgColor="bg-green-50"
        />
      </div>

      {/* Model Performance */}
      <ModelPerformanceCard />
    </div>
  );
}
