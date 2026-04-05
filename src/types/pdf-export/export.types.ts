export interface ExportActionItem {
  description: string;
  display_order: number;
}

export interface ExportRecommendation {
  category: string;
  title: string;
  description: string;
  impact_level: string;
  action_items: ExportActionItem[];
}

export interface ExportSectionFactor {
  factor_name: string;
  success_label: "High" | "Medium" | "Low";
}

export interface ExportAnalysisSummary {
  strengths: string;
  areas_for_attention: string;
  market_assessment: string;
}

export interface ExportProjectData {
  project_title: string;
  company_name: string;
  sector: string;
  budget: string;
  project_status: string;
  success_score: number;
  confidence_score: number;
  status_label: string;
  evaluated_at: string;
  analysis_summary: ExportAnalysisSummary;
  section_factors: ExportSectionFactor[];
  recommendations: ExportRecommendation[];
}

export interface ExportProjectResponse {
  success: boolean;
  statusCode: number;
  message: string;
  timestamp: string;
  path: string;
  correlationId: string;
  data: ExportProjectData;
}
