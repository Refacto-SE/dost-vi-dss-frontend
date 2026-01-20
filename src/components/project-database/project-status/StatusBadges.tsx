import React from "react";
import { Badge } from "../../ui/badge";
import {
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Clock,
  Award,
  XCircle,
} from "lucide-react";
import { ProjectClassification } from "@/types/project-database";

interface StatusBadgeProps {
  status: string;
  successRate: number;
}

export function StatusBadge({ status, successRate }: StatusBadgeProps) {
  if (status === "Predicted Successful") {
    return (
      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
        <CheckCircle className="w-3 h-3 mr-1" />
        Successful
      </Badge>
    );
  } else if (status === "At Risk") {
    return (
      <Badge className="bg-[#CE1126]/10 text-[#CE1126] hover:bg-[#CE1126]/10 border-[#CE1126]/30">
        <AlertTriangle className="w-3 h-3 mr-1" />
        At Risk
      </Badge>
    );
  } else {
    return (
      <Badge className="bg-[#FCD116]/20 text-yellow-800 hover:bg-[#FCD116]/20 border-[#FCD116]/40">
        <TrendingUp className="w-3 h-3 mr-1" />
        Moderate Risk
      </Badge>
    );
  }
}

interface ClassificationBadgeProps {
  classification: ProjectClassification;
}

export function ClassificationBadge({
  classification,
}: ClassificationBadgeProps) {
  switch (classification) {
    case "graduated":
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
          <Award className="w-3 h-3 mr-1" />
          Graduated (Success)
        </Badge>
      );
    case "terminated":
      return (
        <Badge className="bg-[#CE1126]/10 text-[#CE1126] hover:bg-[#CE1126]/10 border-[#CE1126]/30">
          <XCircle className="w-3 h-3 mr-1" />
          Terminated (Failed)
        </Badge>
      );
    case "withdrawn":
      return (
        <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-orange-200">
          <XCircle className="w-3 h-3 mr-1" />
          Withdrawn (Failed)
        </Badge>
      );
    case "ongoing":
    default:
      return (
        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200">
          <Clock className="w-3 h-3 mr-1" />
          Ongoing
        </Badge>
      );
  }
}
