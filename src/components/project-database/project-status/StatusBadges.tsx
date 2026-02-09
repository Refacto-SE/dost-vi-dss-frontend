import React from "react";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Clock,
  Award,
  XCircle,
} from "lucide-react";
import { ProjectStatus } from "@/types/project-database";

interface StatusBadgeProps {
  status: string;
  successRate: number;
}

export function StatusBadge({ status, successRate }: StatusBadgeProps) {
  // Prefer deriving risk label from numeric score when available.
  const rate = typeof successRate === "number" ? successRate : 0;
  const derived =
    rate >= 70
      ? "Predicted Successful"
      : rate >= 40
        ? "Moderate Risk"
        : "At Risk";

  const label = status || derived;

  if (label === "Predicted Successful") {
    return (
      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
        <CheckCircle className="w-3 h-3 mr-1" />
        Successful
      </Badge>
    );
  } else if (label === "At Risk") {
    return (
      <Badge className="bg-destructive/10 text-destructive hover:bg-destructive/10 border-destructive/30">
        <AlertTriangle className="w-3 h-3 mr-1" />
        At Risk
      </Badge>
    );
  } else {
    return (
      <Badge className="bg-accent/20 text-yellow-800 hover:bg-accent/20 border-accent/40">
        <TrendingUp className="w-3 h-3 mr-1" />
        Moderate Risk
      </Badge>
    );
  }
}

interface ClassificationBadgeProps {
  classification: ProjectStatus;
}

export function ClassificationBadge({
  classification,
}: ClassificationBadgeProps) {
  switch (classification) {
    case "GRADUATED":
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
          <Award className="w-3 h-3 mr-1" />
          Graduated (Success)
        </Badge>
      );
    case "TERMINATED":
      return (
        <Badge className="bg-destructive/10 text-destructive hover:bg-destructive/10 border-destructive/30">
          <XCircle className="w-3 h-3 mr-1" />
          Terminated (Failed)
        </Badge>
      );
    case "WITHDRAWN":
      return (
        <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-orange-200">
          <XCircle className="w-3 h-3 mr-1" />
          Withdrawn (Failed)
        </Badge>
      );
    case "INPROGRESS":
    default:
      return (
        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200">
          <Clock className="w-3 h-3 mr-1" />
          In Progress
        </Badge>
      );
  }
}
