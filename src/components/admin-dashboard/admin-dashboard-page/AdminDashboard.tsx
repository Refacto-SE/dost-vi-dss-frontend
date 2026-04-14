"use client";

import React from "react";
import { Brain, Activity, Clock, RefreshCcw } from "lucide-react";
import { MetricCard } from "@/components/admin-dashboard/metric-card";
import { useAdminDashboard } from "@/hooks/admin-dashboard/useAdminDashboard";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

function formatRelativeTime(dateString: string): string {
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const date = new Date(dateString);
  const now = new Date();
  const diffInDays = Math.round(
    (date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffInDays === 0) return "Today";
  if (diffInDays === -1) return "Yesterday";
  if (diffInDays > -30) return rtf.format(diffInDays, "day");

  const diffInMonths = Math.round(diffInDays / 30);
  if (diffInMonths > -12) return rtf.format(diffInMonths, "month");

  return rtf.format(Math.round(diffInDays / 365), "year");
}

export function AdminDashboard() {
  const { data, isLoading, isError, refetch } = useAdminDashboard();

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 mt-5 px-4 sm:px-6 lg:px-8">
        <div>
          <div className="h-9 bg-muted rounded w-64 max-w-[80%] mb-2 animate-pulse"></div>
          <div className="h-5 bg-muted rounded w-96 max-w-full animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Model Accuracy"
            icon={Brain}
            isLoading
            iconColor="text-blue-500"
            bgColor="bg-blue-50"
          />
          <MetricCard
            title="System Health"
            icon={Activity}
            isLoading
            iconColor="text-[#0033A0]"
            bgColor="bg-blue-100"
          />
          <MetricCard
            title="Pending Retraining"
            icon={Clock}
            isLoading
            iconColor="text-amber-500"
            bgColor="bg-amber-50"
          />
          <MetricCard
            title="Last Retrained"
            icon={RefreshCcw}
            isLoading
            iconColor="text-green-500"
            bgColor="bg-green-50"
          />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 mt-5 px-4 sm:px-6 lg:px-8">
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to load admin dashboard statistics.
            <div className="mt-4">
              <Button onClick={() => refetch()} variant="outline">
                Try Again
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="max-w-5xl mx-auto space-y-6 mt-5 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div>
        <h1 className="mt-7 text-3xl font-semibold tracking-tight text-primary">
          Admin Dashboard
        </h1>
        <p className="text-slate-600">
          System-wide overview and management controls
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Model Accuracy"
          icon={Brain}
          value={
            data.accuracy_available && data.model_accuracy !== null
              ? `${(data.model_accuracy * 100).toFixed(1)}%`
              : "Unavailable"
          }
          subtitle="Current prediction accuracy"
          iconColor="text-blue-500"
          bgColor="bg-blue-50"
        />

        <MetricCard
          title="System Health"
          icon={Activity}
          value={
            data.ml_service_health.status.charAt(0).toUpperCase() +
            data.ml_service_health.status.slice(1)
          }
          subtitle={
            data.ml_service_health.status === "unreachable"
              ? "ML service is down"
              : `Uptime: ${
                  data.ml_service_health.uptime
                    ? Math.round(data.ml_service_health.uptime / 60) + "m"
                    : "Unknown"
                }`
          }
          iconColor="text-[#0033A0]"
          bgColor="bg-blue-100"
          statusIndicator={data.ml_service_health.status}
          valueColor={
            data.ml_service_health.status === "unreachable"
              ? "text-red-500"
              : data.ml_service_health.status === "degraded"
                ? "text-amber-500"
                : "text-green-500"
          }
        />

        <MetricCard
          title="Pending Retraining"
          icon={Clock}
          value={data.pending_retrain_count}
          subtitle="Eligible projects awaiting retraining"
          iconColor="text-amber-500"
          bgColor="bg-amber-50"
        />

        <MetricCard
          title="Last Retrained"
          icon={RefreshCcw}
          value={
            data.last_retrained_at
              ? new Intl.DateTimeFormat("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }).format(new Date(data.last_retrained_at))
              : "Never"
          }
          subtitle={
            data.last_retrained_at
              ? formatRelativeTime(data.last_retrained_at)
              : "No retraining history"
          }
          iconColor="text-green-500"
          bgColor="bg-green-50"
        />
      </div>
    </div>
  );
}
