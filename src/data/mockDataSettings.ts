import { UserProfile } from "@/types/auth";
import {
  PasswordData,
  SettingsData,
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
  department: "Regional Office",
};

export const mockSystemSettings: SystemSettings = {
  successThreshold: 75,
  riskThreshold: 60,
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

export const mockSettingsData: SettingsData = {
  profile: {
    id: mockUserProfile.id,
    email: mockUserProfile.email,
    role: mockUserProfile.role,
    name: mockUserProfile.name,
    status: mockUserProfile.status,
    position: mockUserProfile.position,
    department: mockUserProfile.department,
  },
  system: {
    successThreshold: mockSystemSettings.successThreshold,
    riskThreshold: mockSystemSettings.riskThreshold,
    autoRefreshData: mockSystemSettings.autoRefreshData,
    enableNotifications: mockSystemSettings.enableNotifications,
    defaultPredictionModel: mockSystemSettings.defaultPredictionModel,
    maxFileSize: mockSystemSettings.maxFileSize,
    sessionTimeout: mockSystemSettings.sessionTimeout,
  },
  threshold: {
    highSuccessMin: mockThresholdSettings.highSuccessMin,
    moderateSuccessMin: mockThresholdSettings.moderateSuccessMin,
    atRiskMax: mockThresholdSettings.atRiskMax,
    confidenceMin: mockThresholdSettings.confidenceMin,
  },
  password: {
    currentPassword: mockPasswordData.currentPassword,
    newPassword: mockPasswordData.newPassword,
    confirmPassword: mockPasswordData.confirmPassword,
  },
};
