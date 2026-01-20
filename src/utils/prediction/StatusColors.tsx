import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

const successColor = "#10b981";
const riskColor = "#FCD116";
const failColor = "#CE1126";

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
  if (rate >= riskVal) return "text-[#FCD116]";
  return "text-[#CE1126]";
}

export function getStatusBgColor(rate: number) {
  if (rate >= successVal) return "bg-green-50 border-green-200";
  if (rate >= riskVal) return "bg-[#FCD116]/10 border-[#FCD116]/30";
  return "bg-[#CE1126]/10 border-[#CE1126]/30";
}
