import { api } from "@/lib/api";
import { API_ROUTES } from "@/lib/api/routes";
import {
  SecurityData,
  SessionConfigResponse,
  SettingsChangePassword,
  SettingsProfile,
  SettingsUpdateProfile,
  ThresholdSettings,
} from "@/types/settings";
import { mockThresholdSettingsData } from "@/data/mockDataSettings";

// Fetch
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
  const response = await api.get<{
    data: SessionConfigResponse;
  }>(API_ROUTES.SYSTEM_CONFIG.GET);

  return {
    system: {
      sessionTimeout: response.data.data.sessionTimeoutMinutes,
    },
    password: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  };
}

// Patch/Update
// export async function patchSettingsGeneral(): Promise<ThresholdSettings> {
// }

export async function patchSettingsProfile(
  update: Partial<SettingsUpdateProfile>
): Promise<{
  data: SettingsProfile;
  message: string;
}> {
  const response = await api.patch(API_ROUTES.USERS.UPDATE_PROFILE, update);
  return {
    data: response.data.data,
    message: response.data.message,
  };
}

export async function patchSettingsSecurity(
  newPassword: SettingsChangePassword
): Promise<{
  data: SettingsChangePassword;
  message: string;
  status: number;
}> {
  const response = await api.patch(
    API_ROUTES.USERS.CHANGE_PASSWORD,
    newPassword,
    {
      validateStatus: () => true,
    }
  );

  return {
    status: response.status,
    data: response.data.data,
    message: response.data.message,
  };
}

export async function patchSettingsSessionTimeout(
  sessionTimeoutMinutes: number
): Promise<{
  data: SessionConfigResponse;
  message: string;
  status: number;
}> {
  const response = await api.patch(
    API_ROUTES.SYSTEM_CONFIG.UPDATE,
    {
      sessionTimeoutMinutes,
    },
    {
      validateStatus: () => true,
    }
  );

  return {
    status: response.status,
    data: response.data.data,
    message: response.data.message,
  };
}
