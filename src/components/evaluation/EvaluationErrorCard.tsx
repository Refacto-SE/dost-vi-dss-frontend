"use client";

import { ReactNode } from "react";
import {
  AlertCircle,
  RefreshCcw,
  ServerCrash,
  TriangleAlert,
  WifiOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  getErrorCorrelationId,
  getErrorMessage,
  getErrorStatusCode,
} from "@/lib/errors";

interface EvaluationErrorCardProps {
  error: unknown;
  onRetry: () => void;
  isRetrying?: boolean;
  projectSelector?: ReactNode;
}

function getEvaluationErrorHeadline(statusCode: number | null) {
  if (statusCode === 404) {
    return "We could not find this project evaluation";
  }

  if (statusCode === 403) {
    return "You do not have permission to view this project";
  }

  if (statusCode === null) {
    return "Connection issue while loading evaluation data";
  }

  if (statusCode >= 500) {
    return "The server is having trouble right now";
  }

  return "We could not load this evaluation";
}

function getEvaluationErrorHint(statusCode: number | null) {
  if (statusCode === 404) {
    return "The selected project may have been removed, or the link may be outdated.";
  }

  if (statusCode === 403) {
    return "You may not have the required permission for this project. Contact your administrator if this looks incorrect.";
  }

  if (statusCode === null || statusCode >= 500) {
    return "Please retry in a moment. If this continues, share the correlation ID with support.";
  }

  return "Retry first. If the problem persists, contact support.";
}

function getStatusLabel(statusCode: number | null) {
  if (statusCode === 404) {
    return "Project not found";
  }

  if (statusCode === 403) {
    return "Access denied";
  }

  if (statusCode === null) {
    return "Connection problem";
  }

  if (statusCode >= 500) {
    return "Server error";
  }

  return "Request failed";
}

function renderStatusIcon(statusCode: number | null) {
  if (statusCode === null) {
    return <WifiOff className="w-3.5 h-3.5" />;
  }

  if (statusCode >= 500) {
    return <ServerCrash className="w-3.5 h-3.5" />;
  }

  if (statusCode === 404 || statusCode === 403) {
    return <TriangleAlert className="w-3.5 h-3.5" />;
  }

  return <AlertCircle className="w-3.5 h-3.5" />;
}

export function EvaluationErrorCard({
  error,
  onRetry,
  isRetrying = false,
  projectSelector,
}: EvaluationErrorCardProps) {
  const statusCode = getErrorStatusCode(error);
  const correlationId = getErrorCorrelationId(error);
  const message = getErrorMessage(error);
  const headline = getEvaluationErrorHeadline(statusCode);
  const hint = getEvaluationErrorHint(statusCode);
  const statusLabel = getStatusLabel(statusCode);

  return (
    <Card className="border-destructive/30 bg-linear-to-br from-red-50/80 via-white to-red-50/40 animate-in fade-in-50 duration-300">
      <CardHeader className="space-y-3 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className="border-destructive/30 text-destructive"
          >
            {renderStatusIcon(statusCode)}
            {statusLabel}
          </Badge>
          {statusCode && (
            <Badge variant="secondary" className="font-mono text-xs">
              HTTP {statusCode}
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg text-destructive">{headline}</CardTitle>
        <p className="text-sm text-muted-foreground">{hint}</p>
      </CardHeader>

      <CardContent className="space-y-4 pt-0">
        <div className="rounded-md border border-destructive/20 bg-white/70 p-3">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            Technical message
          </p>
          <p className="mt-1 text-sm text-foreground">{message}</p>
          {correlationId && (
            <p className="mt-2 text-xs font-mono text-muted-foreground">
              Correlation ID: {correlationId}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            onClick={onRetry}
            disabled={isRetrying}
            className="gap-2"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            {isRetrying ? "Retrying" : "Retry loading"}
          </Button>
        </div>

        {projectSelector && (
          <div className="rounded-lg border border-border/70 bg-white/80 p-3">
            <p className="mb-2 text-sm font-medium text-foreground">
              Try another evaluated project
            </p>
            <p className="mb-3 text-xs text-muted-foreground">
              Selecting a different project can help you continue while this one
              is unavailable.
            </p>
            {projectSelector}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
