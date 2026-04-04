import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

const successColor = "#10b981";
const moderateRiskColor = "#FCD116";
const atRiskColor = "#f97316";
const needsRevisionColor = "#CE1126";

const successVal = 75;
const moderateRiskVal = 60;
const atRiskVal = 40;

export function getBarColor(score: number) {
  if (score >= successVal) return successColor;
  if (score >= moderateRiskVal) return moderateRiskColor;
  if (score >= atRiskVal) return atRiskColor;
  return needsRevisionColor;
}

export function getProgressColor(rate: number) {
  if (rate >= successVal) return successColor;
  if (rate >= moderateRiskVal) return moderateRiskColor;
  if (rate >= atRiskVal) return atRiskColor;
  return needsRevisionColor;
}

export function getStatus(rate: number) {
  if (rate >= successVal) return "Likely Successful";
  if (rate >= moderateRiskVal) return "Moderate Risk";
  if (rate >= atRiskVal) return "At Risk";
  return "Needs Revision";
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

export function getStatusColor(rate: number) {
  if (rate >= successVal) return "text-green-600";
  if (rate >= moderateRiskVal) return "text-accent";
  if (rate >= atRiskVal) return "text-orange-600";
  return "text-destructive";
}

export function getStatusBgColor(rate: number) {
  if (rate >= successVal) return "bg-green-500/10 border-green-500/30";
  if (rate >= moderateRiskVal) return "bg-accent/10 border-accent/30";
  if (rate >= atRiskVal) return "bg-orange-500/10 border-orange-500/30";
  return "bg-destructive/10 border-destructive/30";
}

export function getSuccessRateColor(rate: number): string {
  if (rate >= successVal)
    return "bg-green-500/10 text-green-600 border-green-500/30";
  if (rate >= 60) return "bg-accent/10 text-accent border-accent/30";
  if (rate >= 40)
    return "bg-orange-500/10 text-orange-600 border-orange-500/30";
  return "bg-destructive/10 text-destructive border-destructive/30";
}
