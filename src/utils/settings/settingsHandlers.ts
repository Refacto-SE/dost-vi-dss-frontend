import { UserProfile } from "@/types/auth";
import {
  PasswordData,
  SystemSettings,
  ThresholdSettings,
} from "@/types/settings";
import { toast } from "sonner";

export const handleSaveProfile = () => {
  toast.success("Profile updated successfully");
};

export const handleSaveSystemSettings = () => {
  toast.success("System settings updated successfully");
};

export const handleSaveNotifications = () => {
  toast.success("Notification preferences updated");
};

export const handleSaveAppearance = () => {
  toast.success("Appearance settings updated");
};

export const handleChangePassword = (
  passwordData: PasswordData,
  setPasswordData: React.Dispatch<React.SetStateAction<PasswordData>>
) => {
  if (
    !passwordData.currentPassword ||
    !passwordData.newPassword ||
    !passwordData.confirmPassword
  ) {
    toast.error("Please fill in all password fields");
    return;
  }
  if (passwordData.newPassword !== passwordData.confirmPassword) {
    toast.error("New passwords do not match");
    return;
  }
  if (passwordData.newPassword.length < 8) {
    toast.error("Password must be at least 8 characters long");
    return;
  }
  toast.success("Password changed successfully");
  setPasswordData({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
};

export const handleRefreshModel = () => {
  toast.info("AI model refresh initiated. This may take a few minutes.");
};

export const handleSaveThresholds = (thresholdSettings: ThresholdSettings) => {
  if (
    thresholdSettings.highSuccessMin <= thresholdSettings.moderateSuccessMin
  ) {
    toast.error(
      "High Success threshold must be greater than Moderate Success threshold"
    );
    return;
  }
  if (thresholdSettings.moderateSuccessMin <= thresholdSettings.atRiskMax) {
    toast.error(
      "Moderate Success threshold must be greater than At Risk threshold"
    );
    return;
  }
  toast.success("Success rate thresholds updated successfully");
};

export const emptyProfile: UserProfile = {
  id: "",
  email: "",
  role: "EVALUATOR",
  name: null,
  status: "INACTIVE",
  position: null,
  department: null,
};

export const emptySystemSettings: SystemSettings = {
  successThreshold: 0,
  riskThreshold: 0,
  autoRefreshData: false,
  enableNotifications: false,
  defaultPredictionModel: "",
  maxFileSize: 0,
  sessionTimeout: 0,
};

export const emptyThresholdSettings: ThresholdSettings = {
  highSuccessMin: 0,
  moderateSuccessMin: 0,
  atRiskMax: 0,
  confidenceMin: 0,
};

export const emptyPasswordData: PasswordData = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};
