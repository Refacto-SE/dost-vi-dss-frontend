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

import { getStatusBadgeClass } from "@/utils/prediction";

interface StatusBadgeProps {
  status: string;
}

const statusIcons: Record<string, React.ElementType> = {
  "Likely Successful": CheckCircle,
  "Moderate Risk": TrendingUp,
  "At Risk": AlertTriangle,
  "Needs Revision": XCircle,
};

export function StatusBadge({ status }: StatusBadgeProps) {
  if (!status) return null;

  const Icon = statusIcons[status] || TrendingUp;
  const className = getStatusBadgeClass(status);

  return (
    <Badge className={className}>
      <Icon className="w-3 h-3 mr-1" />
      {status}
    </Badge>
  );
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
