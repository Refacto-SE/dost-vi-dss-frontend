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

// Fetch
export async function fetchSettingsGeneral(): Promise<ThresholdSettings> {
  const response = await api.get<{
    data: ThresholdSettings;
  }>(API_ROUTES.SYSTEM_CONFIG.GET);

  return {
    likelySuccessfulMin: response.data.data.likelySuccessfulMin,
    moderateRiskMin: response.data.data.moderateRiskMin,
    atRiskMin: response.data.data.atRiskMin,
  };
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

export async function patchSettingsGeneral(
  thresholdSettings: ThresholdSettings
): Promise<{
  data: ThresholdSettings;
  message: string;
  status: number;
}> {
  const response = await api.patch(
    API_ROUTES.SYSTEM_CONFIG.UPDATE,
    {
      thresholdSettings: {
        likelySuccessfulMin: thresholdSettings.likelySuccessfulMin,
        moderateRiskMin: thresholdSettings.moderateRiskMin,
        atRiskMin: thresholdSettings.atRiskMin,
      },
    },
    {
      validateStatus: () => true,
    }
  );

  return {
    status: response.status,
    message: response.data.message,
    data: {
      likelySuccessfulMin: response.data.data.likelySuccessfulMin,
      moderateRiskMin: response.data.data.moderateRiskMin,
      atRiskMin: response.data.data.atRiskMin,
    },
  };
}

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
