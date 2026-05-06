"use client";

import { User, Shield, Sliders as SlidersIcon } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../ui";
import { SettingsHeader } from "./settings-header";
import { GeneralTab } from "./general-tab";
import { ProfileTab } from "./profile-tab";
import { SecurityTab } from "./security-tab";
import {
  usePatchSettingsGeneral,
  usePatchSettingsSessionTimeout,
  usePatchSettingsProfile,
  usePatchSettingsSecurity,
  useSettingsGeneral,
  useSettingsProfile,
  useSettingsSecurity,
} from "@/hooks/settings";
import {
  mockThresholdSettings,
  mockUserProfile,
} from "@/data/mockDataSettings";
import { SettingsSkeleton } from "./SettingsSkeleton";
import { useAuth } from "@/contexts/auth.context";
import { useOnboardingTour } from "@/hooks/useOnboardingTour";
import {
  emptyPasswordData,
  GeneralSettings,
  PasswordData,
  ProfileSettings,
  SecuritySettings,
  SettingsProfile,
  SettingsUpdateProfile,
} from "@/types/settings";
import { SESSION_TIMEOUT_FALLBACK_MINUTES } from "@/utils/session/sessionTimeout.helpers";
import { toast } from "sonner";
import { SettingsTour } from "./settings-tour";
import React, { useState } from "react";

export function Settings() {
  const { user } = useAuth();
  const { shouldShowTour, markPageTourDone } = useOnboardingTour();

  const isAdmin = user?.role === "ADMIN";

  const showSettingsTour = shouldShowTour("settings");
  const [activeTab, setActiveTab] = useState(isAdmin ? "general" : "profile");

  const { mutateAsync: updateProfile, isPending: isUpdatingProfile } =
    usePatchSettingsProfile();
  const { mutate: updateThresholdSettings, isPending: isUpdatingThresholds } =
    usePatchSettingsGeneral();
  const { mutateAsync: changePassword, isPending: isChangingPassword } =
    usePatchSettingsSecurity();
  const {
    mutateAsync: updateSessionTimeout,
    isPending: isUpdatingSessionTimeout,
  } = usePatchSettingsSessionTimeout();

  const { data: generalData, isLoading: isGeneralLoading } =
    useSettingsGeneral();
  const { data: profileData, isLoading: isProfileLoading } =
    useSettingsProfile();
  const { data: securityData, isLoading: isSecurityLoading } =
    useSettingsSecurity();

  const thresholdSettings = GeneralSettings(
    generalData ?? mockThresholdSettings
  );

  const userProfile = ProfileSettings(profileData ?? mockUserProfile);
  const securitySettings = SecuritySettings(
    securityData ?? {
      system: { sessionTimeout: SESSION_TIMEOUT_FALLBACK_MINUTES },
      password: emptyPasswordData,
    }
  );

  if (isGeneralLoading || isProfileLoading || isSecurityLoading) {
    return <SettingsSkeleton />;
  }

  const handleSaveProfile = async (
    profile: SettingsProfile
  ): Promise<SettingsProfile | null> => {
    const name = profile.name?.trim() ?? "";
    const office = profile.office?.trim() ?? "";
    const position = profile.position?.trim() ?? "";

    if (!name || !office || !position) {
      toast.error("All fields must be filled out before saving.");
      return null;
    }

    const update: SettingsUpdateProfile = {
      new_name: name,
      new_office: office,
      new_position: position,
    };

    try {
      await updateProfile(update);
      return {
        ...profile,
        name,
        office,
        position,
      };
    } catch {
      return null;
    }
  };

  const handleChangePassword = async (
    passwordData: PasswordData,
    setPasswordData: React.Dispatch<React.SetStateAction<PasswordData>>
  ) => {
    try {
      const res = await changePassword({
        current_password: passwordData.currentPassword,
        new_password: passwordData.newPassword,
      });

      if (res.status == 200) {
        toast.success(res.message);
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error(
        "Failed to change password. Please check your fields and try again."
      );
    }
  };

  const handleSessionTimeoutChange = async (nextTimeout: number) => {
    const response = await updateSessionTimeout(nextTimeout);

    if (response.status !== 200) {
      throw new Error(response.message || "Failed to update session timeout");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {showSettingsTour && (
        <SettingsTour
          onComplete={() => markPageTourDone("settings")}
          setActiveTab={setActiveTab}
          isAdmin={isAdmin}
        />
      )}

      <SettingsHeader />

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList
          className={`grid w-full ${isAdmin ? "grid-cols-3" : "grid-cols-2"} border border-slate-200/80 bg-white/80 p-1 shadow-sm backdrop-blur-sm`}
        >
          {isAdmin && (
            <TabsTrigger
              id="general-tab-trigger"
              value="general"
              className="flex items-center gap-2 cursor-pointer data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              <SlidersIcon className="w-4 h-4" />
              General
            </TabsTrigger>
          )}
          <TabsTrigger
            id="profile-tab-trigger"
            value="profile"
            className="flex items-center gap-2 cursor-pointer data-[state=active]:bg-primary data-[state=active]:text-white"
          >
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger
            id="security-tab-trigger"
            value="security"
            className="flex items-center gap-2 cursor-pointer data-[state=active]:bg-primary data-[state=active]:text-white"
          >
            <Shield className="w-4 h-4" />
            Security
          </TabsTrigger>
        </TabsList>
        <GeneralTab
          isAdmin={isAdmin}
          handleSaveThresholds={updateThresholdSettings}
          isSavingThresholds={isUpdatingThresholds}
          thresholdSettings={thresholdSettings}
        />
        <ProfileTab
          key={`${userProfile.id}-${userProfile.email}-${userProfile.name ?? ""}-${userProfile.office ?? ""}-${userProfile.position ?? ""}-${userProfile.status}`}
          userProfile={userProfile}
          handleSaveProfile={handleSaveProfile}
          isPending={isUpdatingProfile}
        />
        <SecurityTab
          passwordData={emptyPasswordData}
          handleChangePassword={handleChangePassword}
          systemSettings={securitySettings.system}
          isAdmin={isAdmin}
          isPending={isChangingPassword}
          onSessionTimeoutChange={handleSessionTimeoutChange}
          isSavingSessionTimeout={isUpdatingSessionTimeout}
        />
      </Tabs>
    </div>
  );
}
