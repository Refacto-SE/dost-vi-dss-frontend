import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

export function getBarColor(score: number) {
  if (score >= 75) return "#10b981";
  if (score >= 60) return "#FCD116";
  return "#CE1126";
}

export function getProgressColor(rate: number) {
  if (rate >= 80) return "#10b981";
  if (rate >= 60) return "#FCD116";
  return "#CE1126";
}

export function getStatus(rate: number) {
  if (rate >= 70) return "Likely Successful";
  if (rate >= 40) return "Moderate Risk";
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

  if (rate >= 70) {
    status = "success";
  } else if (rate >= 40) {
    status = "risk";
  } else {
    status = "fail";
  }

  const Icon = iconGroup[status];
  return <Icon className="w-4 h-4 mr-2" />;
}

export function getStatusColor(rate: number) {
  if (rate >= 70) return "text-green-600";
  if (rate >= 40) return "text-[#FCD116]";
  return "text-[#CE1126]";
}

export function getStatusBgColor(rate: number) {
  if (rate >= 70) return "bg-green-50 border-green-200";
  if (rate >= 40) return "bg-[#FCD116]/10 border-[#FCD116]/30";
  return "bg-[#CE1126]/10 border-[#CE1126]/30";
}
