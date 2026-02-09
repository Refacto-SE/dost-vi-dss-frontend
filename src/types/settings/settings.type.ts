import { UserProfile } from "../auth";

export interface SystemSettings {
  successThreshold: number;
  riskThreshold: number;
  autoRefreshData: boolean;
  enableNotifications: boolean;
  defaultPredictionModel: string;
  maxFileSize: number;
  sessionTimeout: number;
}

export interface ThresholdSettings {
  highSuccessMin: number;
  moderateSuccessMin: number;
  atRiskMax: number;
  confidenceMin: number;
}

export interface PasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface SettingsData {
  profile: UserProfile;
  system: SystemSettings;
  threshold: ThresholdSettings;
  password: PasswordData;
}

export function allSettingsData(data: SettingsData): SettingsData {
  return {
    profile: {
      id: data.profile.id,
      email: data.profile.email,
      role: data.profile.role,
      name: data.profile.name,
      status: data.profile.status,
      position: data.profile.position,
      department: data.profile.department,
    },
    system: {
      successThreshold: data.system.successThreshold,
      riskThreshold: data.system.riskThreshold,
      autoRefreshData: data.system.autoRefreshData,
      enableNotifications: data.system.enableNotifications,
      defaultPredictionModel: data.system.defaultPredictionModel,
      maxFileSize: data.system.maxFileSize,
      sessionTimeout: data.system.sessionTimeout,
    },
    threshold: {
      highSuccessMin: data.threshold.highSuccessMin,
      moderateSuccessMin: data.threshold.moderateSuccessMin,
      atRiskMax: data.threshold.atRiskMax,
      confidenceMin: data.threshold.confidenceMin,
    },
    password: {
      currentPassword: data.password.currentPassword,
      newPassword: data.password.newPassword,
      confirmPassword: data.password.confirmPassword,
    },
  };
}
