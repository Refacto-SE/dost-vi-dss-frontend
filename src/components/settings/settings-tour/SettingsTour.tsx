"use client";

import { useCallback } from "react";
import { ProductTour } from "@/components/product-tour";
import type { ProductTourProps, TourStep } from "@/types/product-tour";

const settingsTourSteps: TourStep[] = [
  {
    id: "settings-general-tab",
    title: "Adjust success threshold",
    description:
      "Use these sliders to configure the project success rate thresholds and system defaults.",
    target: "#settings-general-tab",
    position: "bottom",
  },
  {
    id: "settings-profile-tab",
    title: "Change personal information",
    description:
      "Here you can update your name, office, and position. Note that your email address cannot be changed.",
    target: "#settings-profile-tab",
    position: "bottom",
  },
  {
    id: "settings-security-tab",
    title: "Change your password",
    description:
      "Use this section to update your account password and manage security settings.",
    target: "#settings-security-tab",
    position: "bottom",
  },
];

export type SettingsTourProps = Pick<
  ProductTourProps,
  "onComplete" | "onStepChange" | "storageKey"
>;

export function SettingsTour({
  onComplete,
  onStepChange,
  storageKey,
  setActiveTab,
}: SettingsTourProps & { setActiveTab: (val: string) => void }) {
  const handleStepChange = useCallback(
    (stepIndex: number, stepId: string, isComplete: boolean) => {
      if (!isComplete) {
        const tabValueMap: Record<string, string> = {
          "settings-general-tab": "general",
          "settings-profile-tab": "profile",
          "settings-security-tab": "security",
        };

        const newValue = tabValueMap[stepId];
        if (newValue) {
          setActiveTab(newValue);
        }
      }

      onStepChange?.(stepIndex, stepId, isComplete);
    },
    [onStepChange, setActiveTab]
  );

  return (
    <ProductTour
      steps={settingsTourSteps}
      onComplete={onComplete}
      onStepChange={handleStepChange}
      storageKey={storageKey}
    />
  );
}

export const SETTINGS_TOUR_STORAGE_KEY = "dss-product-tour-settings-completed";
