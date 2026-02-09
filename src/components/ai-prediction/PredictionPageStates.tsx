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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <Skeleton className="h-5 w-32" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <Skeleton className="h-5 w-40" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-32 w-full" />
            <div className="grid grid-cols-2 gap-4">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contribution Bar Skeleton */}
      <Card>
        <CardHeader>
          <Skeleton className="h-5 w-64" />
          <Skeleton className="h-4 w-96" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-80 w-full" />
        </CardContent>
      </Card>

      {/* Analysis Summary Skeleton */}
      <Card>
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
      <Alert className="border-destructive bg-red-50">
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
