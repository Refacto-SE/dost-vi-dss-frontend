import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

const successColor = "#10b981";
const riskColor = "#FCD116"; // accent
const failColor = "#CE1126"; // destructive

const successVal = 75;
const riskVal = 60;

export function getBarColor(score: number) {
  if (score >= successVal) return successColor;
  if (score >= riskVal) return riskColor;
  return failColor;
}

export function getProgressColor(rate: number) {
  if (rate >= successVal) return successColor;
  if (rate >= riskVal) return riskColor;
  return failColor;
}

export function getStatus(rate: number) {
  if (rate >= successVal) return "Likely Successful";
  if (rate >= riskVal) return "Moderate Risk";
  return "High Risk - Likely to Fail";
}

type IconStatus = "success" | "risk" | "fail";

const iconGroup = {
  success: CheckCircle,
  risk: AlertTriangle,
  fail: XCircle,
};

interface StatusIconProps {
  rate: number;
}

export function StatusIcon({ rate }: StatusIconProps) {
  let status: IconStatus;

  if (rate >= successVal) {
    status = "success";
  } else if (rate >= riskVal) {
    status = "risk";
  } else {
    status = "fail";
  }

  const Icon = iconGroup[status];
  return <Icon className="w-4 h-4 mr-2" />;
}

export function getStatusColor(rate: number) {
  if (rate >= successVal) return "text-green-600";
  if (rate >= riskVal) return "text-accent";
  return "text-destructive";
}

export function getStatusBgColor(rate: number) {
  if (rate >= successVal) return "bg-green-50 border-green-200";
  if (rate >= riskVal) return "bg-accent/10 border-accent/30";
  return "bg-destructive/10 border-destructive/30";
}

export function getSuccessRateColor(rate: number): string {
  if (rate >= 80) return "bg-green-100 text-green-700 border-green-200";
  if (rate >= 60) return "bg-yellow-100 text-yellow-700 border-yellow-200";
  if (rate >= 40) return "bg-orange-100 text-orange-700 border-orange-200";
  return "bg-red-100 text-red-700 border-red-200";
}
