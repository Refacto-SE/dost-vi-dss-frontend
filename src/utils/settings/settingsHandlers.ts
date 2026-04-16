import { ThresholdSettings } from "@/types/settings";
import { toast } from "sonner";

export const handleSaveSystemSettings = () => {
  toast.success("System settings updated successfully");
};

export const handleSaveNotifications = () => {
  toast.success("Notification preferences updated");
};

export const handleSaveAppearance = () => {
  toast.success("Appearance settings updated");
};

export const handleRefreshModel = () => {
  toast.info("AI model refresh initiated. This may take a few minutes.");
};

export const handleSaveThresholds = (thresholdSettings: ThresholdSettings) => {
  if (
    thresholdSettings.likelySuccessfulMin <= thresholdSettings.moderateRiskMin
  ) {
    toast.error(
      "Likely Successful threshold must be greater than Moderate Risk threshold"
    );
    return;
  }
  if (thresholdSettings.moderateRiskMin <= thresholdSettings.atRiskMin) {
    toast.error(
      "Moderate Risk threshold must be greater than At Risk threshold"
    );
    return;
  }
  toast.success("Success rate thresholds updated successfully");
};
