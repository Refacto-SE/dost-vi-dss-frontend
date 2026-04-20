import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

const successColor = "var(--status-success)";
const moderateRiskColor = "var(--status-moderate)";
const atRiskColor = "var(--status-at-risk)";
const needsRevisionColor = "var(--status-needs-revision)";

const successVal = 75;
const moderateRiskVal = 60;
const atRiskVal = 45;

export function getProgressColor(status: string) {
  if (status === "Likely Successful") return successColor;
  if (status === "Moderate Risk") return moderateRiskColor;
  if (status === "At Risk") return atRiskColor;
  return needsRevisionColor;
}

type IconStatus = "success" | "moderate" | "atRisk" | "needsRevision";

const iconGroup = {
  success: CheckCircle,
  moderate: AlertTriangle,
  atRisk: AlertTriangle,
  needsRevision: XCircle,
};

interface StatusIconProps {
  rate: number;
}

export function StatusIcon({ rate }: StatusIconProps) {
  let status: IconStatus;

  if (rate >= successVal) {
    status = "success";
  } else if (rate >= moderateRiskVal) {
    status = "moderate";
  } else if (rate >= atRiskVal) {
    status = "atRisk";
  } else {
    status = "needsRevision";
  }

  const Icon = iconGroup[status];
  return <Icon className="w-4 h-4 mr-2" />;
}

export function getStatusColor(status: string) {
  if (status === "Likely Successful") return "text-green-700";
  if (status === "Moderate Risk") return "text-amber-700";
  if (status === "At Risk") return "text-orange-700";
  return "text-rose-700";
}

export function getStatusBgColor(status: string) {
  if (status === "Likely Successful") return "bg-green-50/45 border-green-200";
  if (status === "Moderate Risk") return "bg-amber-50/35 border-amber-200";
  if (status === "At Risk") return "bg-orange-50/40 border-orange-200";
  return "bg-rose-50/40 border-rose-200";
}

export function getStatusBadgeClass(status: string) {
  if (status === "Likely Successful") {
    return "border-green-200 bg-green-100 text-green-800 hover:bg-green-100";
  }
  if (status === "Moderate Risk") {
    return "border-amber-200 bg-amber-100 text-amber-800 hover:bg-amber-100";
  }
  if (status === "At Risk") {
    return "border-orange-200 bg-orange-100 text-orange-800 hover:bg-orange-100";
  }
  return "border-rose-200 bg-rose-100 text-rose-800 hover:bg-rose-100";
}

export function getSuccessRateColor(rate: number): string {
  if (rate >= successVal) return "bg-green-100 text-green-800 border-green-200";
  if (rate >= moderateRiskVal)
    return "bg-amber-100 text-amber-800 border-amber-200";
  if (rate >= atRiskVal)
    return "bg-orange-100 text-orange-800 border-orange-200";
  return "bg-rose-100 text-rose-800 border-rose-200";
}
