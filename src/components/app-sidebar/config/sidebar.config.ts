import {
  LayoutDashboard,
  FileUp,
  BrainCircuit,
  Lightbulb,
  Database,
  Files,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";

export type SidebarItemConfig = {
  label: string;
  key: string;
  icon: React.ElementType;
};

export const administrationItems: SidebarItemConfig[] = [
  { label: "Admin Dashboard", key: "admin-dashboard", icon: TrendingUp },
  { label: "User Management", key: "user-management", icon: Users },
];

export const evaluationItems: SidebarItemConfig[] = [
  { label: "Dashboard", key: "dashboard", icon: LayoutDashboard },
  { label: "Upload Proposal", key: "upload", icon: FileUp },
  { label: "AI Prediction", key: "prediction", icon: BrainCircuit },
  { label: "Recommendations", key: "recommendations", icon: Lightbulb },
  { label: "Projects Database", key: "projects", icon: Database },
  { label: "Reports", key: "reports", icon: Files },
  { label: "Settings", key: "settings", icon: Settings },
];

export const getSidebarHref = (key: string) => {
  if (key === "dashboard") return "/dashboard";
  if (key === "reports") return "/reports";
  if (key === "upload") return "/upload-project";
  if (key === "prediction") return "/prediction";
  if (key === "recommendations") return "/recommendation";
  if (key === "projects") return "/project-database";
  if (key === "settings") return "/settings";
  if (key === "admin-dashboard") return "/admin-dashboard";
  if (key === "user-management") return "/user-management";
  return `/${key}`;
};
