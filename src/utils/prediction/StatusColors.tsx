import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

const successColor = "#10b981";
const moderateRiskColor = "#FCD116";
const atRiskColor = "#f97316";
const needsRevisionColor = "#CE1126";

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
  if (status === "Likely Successful") return "text-green-600";
  if (status === "Moderate Risk") return "text-accent";
  if (status === "At Risk") return "text-orange-600";
  return "text-destructive";
}

export function getStatusBgColor(status: string) {
  if (status === "Likely Successful")
    return "bg-green-500/10 border-green-500/30";
  if (status === "Moderate Risk") return "bg-accent/10 border-accent/30";
  if (status === "At Risk") return "bg-orange-500/10 border-orange-500/30";
  return "bg-destructive/10 border-destructive/30";
}

export function getSuccessRateColor(rate: number): string {
  if (rate >= successVal)
    return "bg-green-500/10 text-green-600 border-green-500/30";
  if (rate >= moderateRiskVal)
    return "bg-accent/10 text-accent border-accent/30";
  if (rate >= atRiskVal)
    return "bg-orange-500/10 text-orange-600 border-orange-500/30";
  return "bg-destructive/10 text-destructive border-destructive/30";
}
