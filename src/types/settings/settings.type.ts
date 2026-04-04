import type { UserProfile } from "@/types/auth";

export interface SystemSettings {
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

export interface SecurityData {
  system: SystemSettings;
  password: PasswordData;
}

export interface SettingsProfile {
  id: string;
  email: string;
  role: "ADMIN" | "EVALUATOR";
  name: string | null;
  status: UserProfile["status"];
  position?: string | null;
  office?: string | null;
}

export interface SettingsUpdateProfile {
  new_name: string;
  new_office: string;
  new_position: string;
}

export interface SettingsChangePassword {
  current_password: string;
  new_password: string;
}

export function GeneralSettings(data: ThresholdSettings): ThresholdSettings {
  return {
    highSuccessMin: data.highSuccessMin,
    moderateSuccessMin: data.moderateSuccessMin,
    atRiskMax: data.atRiskMax,
    confidenceMin: data.confidenceMin,
  };
}

export function ProfileSettings(
  data: SettingsProfile | UserProfile
): SettingsProfile {
  return {
    id: data.id,
    email: data.email,
    role: data.role as "ADMIN" | "EVALUATOR",
    name: data.name,
    status: data.status,
    position: data.position,
    office: data.office,
  };
}

export function SecuritySettings(data: SecurityData): SecurityData {
  return {
    system: {
      autoRefreshData: data.system.autoRefreshData,
      enableNotifications: data.system.enableNotifications,
      defaultPredictionModel: data.system.defaultPredictionModel,
      maxFileSize: data.system.maxFileSize,
      sessionTimeout: data.system.sessionTimeout,
    },
    password: {
      currentPassword: data.password.currentPassword,
      newPassword: data.password.newPassword,
      confirmPassword: data.password.confirmPassword,
    },
  };
}

export const emptyPasswordData: PasswordData = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};
