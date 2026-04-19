import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import {
  UploadFilesResponse,
  EvaluateRequest,
  EvaluateResponse,
  ProjectsListResponse,
  EvaluationDetailsResponse,
  EvaluationFeedbackRequest,
  EvaluationFeedbackResponse,
  UpdateRecommendationRequest,
  UpdateRecommendationResponse,
  ReplaceRecommendationActionItemsRequest,
  ReplaceRecommendationActionItemsResponse,
  UpdateProjectSummaryRequest,
  UpdateProjectSummaryResponse,
} from "@/types/evaluation";

/**
 * Upload TNA and Project Proposal files
 * @param tna - TNA file
 * @param projectProposal - Project Proposal file
 * @returns Array of uploaded file metadata with file tokens
 */
export async function uploadFiles(
  tna: File,
  projectProposal: File
): Promise<UploadFilesResponse> {
  const formData = new FormData();
  formData.append("project_proposal", projectProposal);
  formData.append("tna", tna);

  const response = await api.post<UploadFilesResponse>(
    API_ROUTES.FILES.UPLOAD_FILES,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
}

/**
 * Trigger evaluation for uploaded files
 * @param request - Evaluation request with evaluator ID and file tokens
 * @returns Project ID and success message
 */
export async function evaluateProject(
  request: EvaluateRequest
): Promise<EvaluateResponse> {
  const response = await api.post<EvaluateResponse>(
    API_ROUTES.EVALUATION.EVALUATE,
    request,
    { timeout: 300_000 }
  );

  return response.data;
}

/**
 * Fetch minimal project list for dropdown
 * @returns Array of projects with basic info
 */
export async function fetchProjectsMinimal(): Promise<ProjectsListResponse> {
  const response = await api.get<ProjectsListResponse>(
    API_ROUTES.PROJECT.LIST_MINIMAL
  );

  return response.data;
}

/**
 * Fetch complete evaluation details for a project
 * @param projectId - Project ID
 * @returns Complete evaluation data including sections and recommendations
 */
export async function fetchEvaluationDetails(
  projectId: string
): Promise<EvaluationDetailsResponse> {
  const response = await api.get<EvaluationDetailsResponse>(
    API_ROUTES.EVALUATION.GET_EVALUATION(projectId)
  );

  return response.data;
}

/**
 * Submit evaluator feedback for a project evaluation
 * @param projectId - Project ID
 * @param payload - Feedback payload with evaluation ID and aspect labels
 * @returns Success message and project ID
 */
export async function submitEvaluationFeedback(
  projectId: string,
  payload: EvaluationFeedbackRequest
): Promise<EvaluationFeedbackResponse> {
  const response = await api.post<EvaluationFeedbackResponse>(
    API_ROUTES.FEEDBACK.SUBMIT(projectId),
    payload
  );

  return response.data;
}

/**
 * Update editable recommendation fields
 */
export async function updateRecommendation(
  recommendationId: string,
  payload: UpdateRecommendationRequest
): Promise<UpdateRecommendationResponse> {
  const response = await api.patch<UpdateRecommendationResponse>(
    API_ROUTES.RECOMMENDATION.UPDATE(recommendationId),
    payload
  );

  return response.data;
}

/**
 * Replace full action items array for a recommendation
 */
export async function replaceRecommendationActionItems(
  recommendationId: string,
  payload: ReplaceRecommendationActionItemsRequest
): Promise<ReplaceRecommendationActionItemsResponse> {
  const response = await api.patch<ReplaceRecommendationActionItemsResponse>(
    API_ROUTES.RECOMMENDATION.REPLACE_ACTION_ITEMS(recommendationId),
    payload
  );

  return response.data;
}

/**
 * Update project summary fields (Title, Proponent, Sector, Budget)
 * @param projectId - Project ID
 * @param payload - Partial project summary payload
 * @returns Updated project summary data
 */
export async function updateProjectSummary(
  projectId: string,
  payload: UpdateProjectSummaryRequest
): Promise<UpdateProjectSummaryResponse> {
  const response = await api.patch<UpdateProjectSummaryResponse>(
    API_ROUTES.PROJECT.UPDATE_SUMMARY(projectId),
    payload
  );

  return response.data;
}
