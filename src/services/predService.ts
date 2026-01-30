import { api } from "@/lib/api";
import { ProjectProposal } from "@/types/prediction";
import { API_ROUTES } from "@/lib/api/routes";

export async function fetchProjects(): Promise<ProjectProposal[]> {
  const response = await api.get(API_ROUTES.PROJECT.LIST);
  return response.data.data;
}
