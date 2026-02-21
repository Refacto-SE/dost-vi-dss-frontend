import { UserProfile } from "@/types/auth";
import {
  PasswordData,
  SecurityData,
  SettingsProfile,
  SystemSettings,
  ThresholdSettings,
} from "@/types/settings";

export const mockUserProfile: UserProfile = {
  id: "1",
  email: "maria.santos@dost.gov.ph",
  role: "ADMIN",
  name: "Dr. Maria Santos",
  status: "ACTIVE",
  position: "Regional Director",
  office: "Regional Office",
};

export const mockSystemSettings: SystemSettings = {
  autoRefreshData: true,
  enableNotifications: true,
  defaultPredictionModel: "advanced",
  maxFileSize: 50,
  sessionTimeout: 60,
};

export const mockThresholdSettings: ThresholdSettings = {
  highSuccessMin: 80,
  moderateSuccessMin: 60,
  atRiskMax: 59,
  confidenceMin: 75,
};

export const mockPasswordData: PasswordData = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export const mockProfileSettings: SettingsProfile = {
  id: mockUserProfile.id,
  email: mockUserProfile.email,
  role: mockUserProfile.role as "ADMIN" | "EVALUATOR",
  name: mockUserProfile.name,
  status: mockUserProfile.status as "ACTIVE" | "INACTIVE" | "SUSPENDED",
  position: mockUserProfile.position,
  office: mockUserProfile.office,
};

export const mockSecuritySettingsData: SecurityData = {
  system: {
    autoRefreshData: mockSystemSettings.autoRefreshData,
    enableNotifications: mockSystemSettings.enableNotifications,
    defaultPredictionModel: mockSystemSettings.defaultPredictionModel,
    maxFileSize: mockSystemSettings.maxFileSize,
    sessionTimeout: mockSystemSettings.sessionTimeout,
  },
  password: {
    currentPassword: mockPasswordData.currentPassword,
    newPassword: mockPasswordData.newPassword,
    confirmPassword: mockPasswordData.confirmPassword,
  },
};

export const mockThresholdSettingsData: ThresholdSettings = {
  highSuccessMin: mockThresholdSettings.highSuccessMin,
  moderateSuccessMin: mockThresholdSettings.moderateSuccessMin,
  atRiskMax: mockThresholdSettings.atRiskMax,
  confidenceMin: mockThresholdSettings.confidenceMin,
};
