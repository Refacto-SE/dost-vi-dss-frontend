export type UserRole = "ADMIN" | "EVALUATOR";

export interface ManualSection {
  id: string;
  title: string;
  description: string;
  allowedRoles: UserRole[];
}

export const MANUAL_SECTIONS: ManualSection[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    description: "Login, tutorials, and key system behaviors.",
    allowedRoles: ["ADMIN", "EVALUATOR"],
  },
  {
    id: "dashboard",
    title: "Dashboard",
    description: "Overview of system metrics and recent activities.",
    allowedRoles: ["ADMIN", "EVALUATOR"],
  },
  {
    id: "upload-project",
    title: "Upload Project",
    description: "How to upload and process new project proposals.",
    allowedRoles: ["ADMIN", "EVALUATOR"],
  },
  {
    id: "project-database",
    title: "Project Database",
    description: "Managing and viewing evaluating projects.",
    allowedRoles: ["ADMIN", "EVALUATOR"],
  },
  {
    id: "ai-prediction",
    title: "AI Prediction",
    description: "Understanding AI assessment and model predictions.",
    allowedRoles: ["ADMIN", "EVALUATOR"],
  },
  {
    id: "recommendation",
    title: "Recommendation",
    description: "Viewing and generating final recommendations.",
    allowedRoles: ["ADMIN", "EVALUATOR"],
  },
  {
    id: "settings",
    title: "Settings",
    description: "Managing your account preferences and defaults.",
    allowedRoles: ["ADMIN", "EVALUATOR"],
  },
  {
    id: "admin-dashboard",
    title: "Admin Dashboard",
    description: "System-wide overview and administrative controls.",
    allowedRoles: ["ADMIN"],
  },
  {
    id: "user-management",
    title: "User Management",
    description: "Managing roles, adding users, and controlling access.",
    allowedRoles: ["ADMIN"],
  },
];
