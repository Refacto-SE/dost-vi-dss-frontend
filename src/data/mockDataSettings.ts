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
  sessionTimeout: 60,
};

export const mockThresholdSettings: ThresholdSettings = {
  likelySuccessfulMin: 75,
  moderateRiskMin: 60,
  atRiskMin: 45,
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
  status: mockUserProfile.status,
  position: mockUserProfile.position,
  office: mockUserProfile.office,
};

export const mockSecuritySettingsData: SecurityData = {
  system: {
    sessionTimeout: mockSystemSettings.sessionTimeout,
  },
  password: {
    currentPassword: mockPasswordData.currentPassword,
    newPassword: mockPasswordData.newPassword,
    confirmPassword: mockPasswordData.confirmPassword,
  },
};

export const mockThresholdSettingsData: ThresholdSettings = {
  likelySuccessfulMin: mockThresholdSettings.likelySuccessfulMin,
  moderateRiskMin: mockThresholdSettings.moderateRiskMin,
  atRiskMin: mockThresholdSettings.atRiskMin,
};
