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
  // system: SystemSettings;
  // threshold: ThresholdSettings;
  // password: PasswordData;
}

// Database Settings format
export interface SettingsDBProfileFormat {
  id: string;
  email: string;
  role: "ADMIN" | "EVALUATOR";
  name: string | null;
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
  position?: string | null;
  department?: string | null;

  // system: {
  //   successThreshold: number;
  //   riskThreshold: number;
  //   autoRefreshData: boolean;
  //   enableNotifications: boolean;
  //   defaultPredictionModel: string;
  //   maxFileSize: number;
  //   sessionTimeout: number;
  // },
  // threshold: {
  //   highSuccessMin: number;
  //   moderateSuccessMin: number;
  //   atRiskMax: number;
  //   confidenceMin: number;
  // },
  // password: {
  //   currentPassword: string;
  //   newPassword: string;
  //   confirmPassword: string;
  // },
}

export function allSettingsData(data: SettingsDBProfileFormat): SettingsData {
  return {
    profile: {
      id: data.id,
      email: data.email,
      role: data.role as "ADMIN" | "EVALUATOR",
      name: data.name,
      status: data.status as "ACTIVE" | "INACTIVE" | "SUSPENDED",
      position: data.position,
      department: data.department,
    },
    // system: {
    //   successThreshold: data.system.successThreshold,
    //   riskThreshold: data.system.riskThreshold,
    //   autoRefreshData: data.system.autoRefreshData,
    //   enableNotifications: data.system.enableNotifications,
    //   defaultPredictionModel: data.system.defaultPredictionModel,
    //   maxFileSize: data.system.maxFileSize,
    //   sessionTimeout: data.system.sessionTimeout,
    // },
    // threshold: {
    //   highSuccessMin: data.threshold.highSuccessMin,
    //   moderateSuccessMin: data.threshold.moderateSuccessMin,
    //   atRiskMax: data.threshold.atRiskMax,
    //   confidenceMin: data.threshold.confidenceMin,
    // },
    // password: {
    //   currentPassword: data.password.currentPassword,
    //   newPassword: data.password.newPassword,
    //   confirmPassword: data.password.confirmPassword,
    // },
  };
}
