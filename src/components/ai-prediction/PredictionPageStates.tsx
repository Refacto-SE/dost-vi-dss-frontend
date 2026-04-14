"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

/**
 * Loading skeleton for PredictionPage content only (below dropdown)
 * Used when evaluation data is being fetched
 */
export function PredictionContentSkeleton() {
  return (
    <>
      {/* Prediction Cards Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-2 h-full border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-6 w-44" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-2">
            <div className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-8 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-8 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-8 w-full" />
            </div>
            <div className="pt-4 border-t border-primary/15 space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-5 w-40" />
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 h-full border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-sm">
          <CardHeader>
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-72" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border-2 border-primary/15 p-8 space-y-6">
              <div className="flex justify-center">
                <Skeleton className="h-40 w-40 rounded-full" />
              </div>
              <div className="space-y-4 text-center">
                <Skeleton className="h-6 w-56 mx-auto" />
                <Skeleton className="h-9 w-44 mx-auto rounded-full" />
              </div>
              <div className="pt-4 border-t border-primary/15 space-y-2">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-12" />
                </div>
                <Skeleton className="h-2 w-full rounded-full" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contribution Bar Skeleton */}
      <Card className="border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-sm">
        <CardHeader>
          <Skeleton className="h-5 w-64" />
          <Skeleton className="h-4 w-96" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-80 w-full" />
        </CardContent>
      </Card>

      {/* Analysis Summary Skeleton */}
      <Card className="border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-sm">
        <CardHeader>
          <Skeleton className="h-5 w-48" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
          </div>
        </CardContent>
      </Card>

      {/* Buttons Skeleton */}
      <div className="flex gap-3 justify-center">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-10 w-40" />
      </div>
    </>
  );
}

/**
 * Full page loading skeleton (for backward compatibility)
 * Shows header, dropdown skeleton, and content skeleton
 */
export function PredictionPageSkeleton() {
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-5 pt-5">
      {/* Header Skeleton */}
      <div className="text-center space-y-2">
        <Skeleton className="h-8 w-48 mx-auto" />
        <Skeleton className="h-4 w-96 mx-auto" />
      </div>

      {/* Project Selector Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-10 w-full" />
      </div>

      <PredictionContentSkeleton />
    </div>
  );
}

interface PredictionErrorStateProps {
  error: Error;
  onRetry?: () => void;
}

/**
 * Error state component for PredictionPage
 */
export function PredictionErrorState({ error }: PredictionErrorStateProps) {
  return (
    <div className="max-w-5xl mx-auto py-8">
      <Alert className="border-destructive/20 bg-red-50/80 shadow-sm">
        <AlertCircle className="w-4 h-4 text-destructive" />
        <AlertDescription className="text-destructive">
          <strong>Failed to load evaluation data.</strong>
          <br />
          {error.message}
        </AlertDescription>
      </Alert>
    </div>
  );
}
