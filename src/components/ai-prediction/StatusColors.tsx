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

export function getStatusIcon(rate: number) {
  if (rate >= 70) return CheckCircle;
  if (rate >= 40) return AlertTriangle;
  return XCircle;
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
