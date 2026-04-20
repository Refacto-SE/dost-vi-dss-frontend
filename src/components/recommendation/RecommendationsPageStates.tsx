"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

/**
 * Loading skeleton for Recommendations content only (below dropdown)
 */
export function RecommendationsContentSkeleton() {
  return (
    <>
      {/* Recommendations List Skeleton */}
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card
            key={i}
            className="border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-sm"
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                <Skeleton className="h-6 w-20" />
              </div>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6 mt-2" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI Summary Skeleton */}
      <Card className="border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-sm">
        <CardHeader>
          <Skeleton className="h-5 w-48" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full mt-2" />
          <Skeleton className="h-4 w-3/4 mt-2" />
        </CardContent>
      </Card>

      {/* Buttons Skeleton */}
      <div className="flex flex-col gap-3 justify-center items-stretch max-w-md mx-auto mb-6 sm:max-w-none sm:flex-row sm:items-center">
        <Skeleton className="h-11 w-full sm:h-10 sm:w-40" />
        <Skeleton className="h-11 w-full sm:h-10 sm:w-40" />
      </div>
    </>
  );
}

/**
 * Full page loading skeleton for RecommendationsPage
 */
export function RecommendationsPageSkeleton() {
  return (
    <div className="max-w-5xl mx-auto min-w-0 space-y-6 px-4 sm:px-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Lightbulb className="w-8 h-8 text-accent shrink-0" />
          <Skeleton className="h-9 w-full max-w-md" />
        </div>
        <Skeleton className="h-5 w-full max-w-sm mx-auto" />
      </div>

      {/* Project Selector Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-10 w-full" />
      </div>

      <RecommendationsContentSkeleton />
    </div>
  );
}

interface RecommendationsErrorStateProps {
  error: Error;
}

/**
 * Error state component for RecommendationsPage
 */
export function RecommendationsErrorState({
  error,
}: RecommendationsErrorStateProps) {
  return (
    <div className="max-w-5xl mx-auto py-8">
      <Alert className="border-destructive/20 bg-red-50/80 shadow-sm">
        <AlertCircle className="w-4 h-4 text-destructive" />
        <AlertDescription className="text-destructive">
          <strong>Failed to load recommendations.</strong>
          <br />
          {error.message}
        </AlertDescription>
      </Alert>
    </div>
  );
}
