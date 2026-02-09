// import { api } from "@/lib/api";
// import { API_ROUTES } from "@/lib/api/routes";
import { SettingsData } from "@/types/settings";
import { mockSettingsData } from "@/data/mockDataSettings";

export async function fetchSettings(): Promise<SettingsData> {
  // const response = await api.get(API_ROUTES.PROJECT.LIST);
  // return response.data.data;

  // routes to mock data for now
  return Promise.resolve(mockSettingsData);
}
