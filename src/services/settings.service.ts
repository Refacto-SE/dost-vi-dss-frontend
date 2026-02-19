import { api } from "@/lib/api";
import { API_ROUTES } from "@/lib/api/routes";
import {
  // SettingsData,
  SettingsDBProfileFormat,
} from "@/types/settings";
// import { mockSettingsData } from "@/data/mockDataSettings";

export async function fetchSettings(): Promise<SettingsDBProfileFormat> {
  const response = await api.get(API_ROUTES.AUTH.PROFILE);
  return response.data.data;

  // routes to mock data for now
  // return Promise.resolve(mockSettingsData);
}
