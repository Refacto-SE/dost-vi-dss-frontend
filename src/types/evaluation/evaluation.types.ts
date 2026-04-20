import { ApiResponse } from "@/types/api";
import type { SuccessLabel } from "@/utils/classification";

// ==================== File Upload Types ====================

export interface UploadedFile {
  file_token: string;
  original_filename: string;
  file_size: number;
  uploaded_at: string;
  document_type: "TNA" | "PROJECT_PROPOSAL";
}

export interface UploadFilesRequest {
  tna: File;
  projectProposal: File;
}

export type UploadFilesResponse = ApiResponse<UploadedFile[]>;

// ==================== Evaluation Types ====================

export interface EvaluateRequest {
  evaluator_id: string;
  tna_file_token: string;
  proposal_file_token: string;
}

export interface EvaluateData {
  projectId: string;
  message: string;
}

export type EvaluateResponse = ApiResponse<EvaluateData>;

// ==================== Projects List Types ====================

export interface ProjectMinimal {
  id: string;
  project_title: string;
  proponent_name: string;
  overall_success_rate?: number;
  created_at: string;
  overall_confidence?: number;
  evaluated_at?: string;
  sector?: string;
}

export type ProjectsListResponse = ApiResponse<ProjectMinimal[]>;

// ==================== Evaluation Details Types ====================

export interface EvaluatorInfo {
  id: string;
  name: string;
  email: string;
}

export interface ProponentInfo {
  id: string;
  name: string;
  email: string;
  contact_number: string;
}

export interface ActionItemInfo {
  id?: string;
  recommendation_id?: string;
  description: string;
  display_order: number;
}

export interface RecommendationInfo {
  id: string;
  evaluation_id?: string;
  category: string;
  impact_level: string;
  title: string;
  description: string;
  display_order: number;
  action_items: ActionItemInfo[];
}

export type EditableImpactLevel =
  | "Critical Impact"
  | "High Impact"
  | "Medium Impact"
  | "Low Impact";

export interface UpdateRecommendationRequest {
  title?: string;
  description?: string;
  impact_level?: EditableImpactLevel;
}

export type UpdateRecommendationResponse = ApiResponse<RecommendationInfo>;

export interface ReplaceRecommendationActionItemsRequest {
  action_items: Array<{
    description: string;
    display_order: number;
  }>;
}

export type ReplaceRecommendationActionItemsResponse = ApiResponse<
  ActionItemInfo[]
>;

export interface ExplanationInfo {
  id: string;
  reasoning: string;
  key_insights: string;
}

export interface ModelVersionInfo {
  model_name: string;
  version_tag: string;
  storage_path: string;
}

export interface SectionResult {
  evaluation_id: string;
  section_name: string;
  success_label: "High" | "Medium" | "Low";
  confidence_score: number;
  explanation: ExplanationInfo;
  recommendation: RecommendationInfo;
  model_version: ModelVersionInfo;
}

export interface AnalysisSummaryInfo {
  strengths: string;
  areas_for_attention: string;
  market_assessment: string;
}

export interface MetaEvaluationInfo {
  overall_success_rate: number;
  overall_confidence: number;
  status_label: string;
}

export interface AISummaryInfo {
  content: string;
  generated_at: string;
}

export interface FeedbackStateInfo {
  submitted: boolean;
  submitted_at: string | null;
  can_submit: boolean;
}

export interface EvaluationDetails {
  project_id: string;
  feedback_state: FeedbackStateInfo;
  project_title: string;
  budget?: number;
  sector?: string;
  evaluated_at: string;
  evaluator: EvaluatorInfo;
  proponent: ProponentInfo;
  meta_evaluation: MetaEvaluationInfo;
  analysis_summary: AnalysisSummaryInfo;
  ai_summary: AISummaryInfo;
  section_results: SectionResult[];
}

export type EvaluationDetailsResponse = ApiResponse<EvaluationDetails>;

// ==================== Evaluation Feedback Types ====================

export interface EvaluationFeedbackRequest {
  marketing_label: SuccessLabel;
  technological_label: SuccessLabel;
  financial_label: SuccessLabel;
  management_label: SuccessLabel;
  socio_economic_label: SuccessLabel;
  environmental_label: SuccessLabel;
}

export interface EvaluationFeedbackData {
  message: string;
  project_id: string;
  feedback_state: FeedbackStateInfo;
}

export type EvaluationFeedbackResponse = ApiResponse<EvaluationFeedbackData>;

// ==================== Project Summary Update Types ====================

export interface UpdateProjectSummaryRequest {
  project_title?: string;
  proponent_name?: string;
  sector?: string;
  budget?: string;
}

export interface ProjectSummaryData {
  id: string;
  project_title: string;
  proponent_name: string;
  budget: string;
  sector: string;
  analysis_date: string;
}

export type UpdateProjectSummaryResponse = ApiResponse<ProjectSummaryData>;
