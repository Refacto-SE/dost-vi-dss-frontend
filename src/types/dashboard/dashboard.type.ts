export interface SectorIndicatorData {
  sector: string;
  projects: number;
  success: number;
  trend: number;
}

// UI interface; mapping isolates future database schema changes
export interface DashboardData {
  confidence_score: number;
  evaluated_at: string;
  project_id: string;
  project_title: string;
  proponent_name: string;
  section_factors: SectionFactorsData[];
  sector: string;
  status_label: string;
  success_score: number;
}
export interface SectionFactorsData {
  factor_name: string;
  success_label: "High" | "Medium" | "Low";
}

// Raw database data interface; update fields here if database schema changes
export interface DashboardDBFormat {
  confidence_score: number;
  evaluated_at: string;
  project_id: string;
  project_title: string;
  proponent_name: string;
  section_factors: {
    factor_name: string;
    success_label: "High" | "Medium" | "Low";
  }[];
  sector: string;
  status_label: string;
  success_score: number;
}

// Map database fields => UI format; update mapping logic here if database schema changes
export function allDashboardData(
  rawData: DashboardDBFormat[]
): DashboardData[] {
  if (!Array.isArray(rawData)) return [];
  return rawData.map((data) => ({
    confidence_score: data.confidence_score,
    evaluated_at: data.evaluated_at,
    project_id: data.project_id,
    project_title: data.project_title,
    proponent_name: data.proponent_name,
    section_factors: data.section_factors,
    sector: data.sector,
    status_label: data.status_label,
    success_score: data.success_score,
  }));
}

// Recent Evaluations status label types
export type StatusBadgeVariant =
  | "default"
  | "destructive"
  | "secondary"
  | "outline"
  | "static";
