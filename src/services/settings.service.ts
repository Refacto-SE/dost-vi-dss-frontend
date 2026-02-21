import { api } from "@/lib/api";
import { API_ROUTES } from "@/lib/api/routes";
import {
  SecurityData,
  SettingsProfile,
  ThresholdSettings,
} from "@/types/settings";
import {
  mockSecuritySettingsData,
  mockThresholdSettingsData,
} from "@/data/mockDataSettings";

export async function fetchSettingsGeneral(): Promise<ThresholdSettings> {
  // const response = await api.get(API_ROUTES.AUTH.PROFILE);
  // return response.data.data;

  // routes to mock data for now
  return Promise.resolve(mockThresholdSettingsData);
}

export async function fetchSettingsProfile(): Promise<SettingsProfile> {
  const response = await api.get(API_ROUTES.AUTH.PROFILE);
  return response.data.data;
}

export async function fetchSettingsSecurity(): Promise<SecurityData> {
  // const response = await api.get(API_ROUTES.AUTH.PROFILE);
  // return response.data.data;

  // routes to mock data for now
  return Promise.resolve(mockSecuritySettingsData);
}
