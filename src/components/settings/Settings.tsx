"use client";

import { User, Shield, Sliders as SlidersIcon } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../ui";
import { SettingsHeader } from "./settings-header";
import { GeneralTab } from "./general-tab";
import { ProfileTab } from "./profile-tab";
import { SecurityTab } from "./security-tab";
import {
  usePatchSettingsProfile,
  usePatchSettingsSecurity,
  useSettingsGeneral,
  useSettingsProfile,
  useSettingsSecurity,
} from "@/hooks/settings";
import { handleSaveThresholds } from "@/utils/settings";
import {
  mockPasswordData,
  mockSystemSettings,
  mockThresholdSettings,
  mockUserProfile,
} from "@/data/mockDataSettings";
import { SettingsSkeleton } from "./SettingsSkeleton";
import { useAuth } from "@/contexts/auth.context";
import {
  emptyPasswordData,
  GeneralSettings,
  PasswordData,
  ProfileSettings,
  SecuritySettings,
  SettingsProfile,
  SettingsUpdateProfile,
} from "@/types/settings";
import { toast } from "sonner";
import { SETTINGS_TOUR_STORAGE_KEY, SettingsTour } from "./settings-tour";
import React, { useState } from "react";

export function Settings() {
  const { user } = useAuth();

  const isAdmin = user?.role === "ADMIN";

  const [showUploadTour, setShowUploadTour] = React.useState(false);
  const [activeTab, setActiveTab] = useState(isAdmin ? "general" : "profile");

  React.useEffect(() => {
    const completed =
      localStorage.getItem(SETTINGS_TOUR_STORAGE_KEY) === "true";
    if (!completed) setShowUploadTour(true);
  }, []);

  const { mutate: updateProfile, isPending: isUpdatingProfile } =
    usePatchSettingsProfile();
  const { mutateAsync: changePassword, isPending: isChangingPassword } =
    usePatchSettingsSecurity();

  const { data: generalData, isLoading: isGeneralLoading } =
    useSettingsGeneral();
  const { data: profileData, isLoading: isProfileLoading } =
    useSettingsProfile();
  const { data: securityData, isLoading: isSecurityLoading } =
    useSettingsSecurity();

  const thresholdSettings = GeneralSettings(
    generalData ?? mockThresholdSettings
  );

  const userProfile = ProfileSettings(profileData?.data ?? mockUserProfile);
  const securitySettings = SecuritySettings(
    securityData ?? {
      system: mockSystemSettings,
      password: mockPasswordData,
    }
  );

  if (isGeneralLoading || isProfileLoading || isSecurityLoading) {
    return <SettingsSkeleton />;
  }

  const handleSaveProfile = (profile: SettingsProfile) => {
    if (!profile.name || !profile.office || !profile.position) {
      toast.error("All fields must be filled out before saving.");
      return;
    }

    const update: SettingsUpdateProfile = {
      new_name: profile.name,
      new_office: profile.office,
      new_position: profile.position,
    };
    updateProfile(update);
    toast.success(profileData?.message);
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

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-5 pt-5">
      {showUploadTour && (
        <SettingsTour
          storageKey={SETTINGS_TOUR_STORAGE_KEY}
          onComplete={() => setShowUploadTour(false)}
          setActiveTab={setActiveTab}
        />
      )}

      <SettingsHeader />

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList
          className={`grid w-full ${isAdmin ? "grid-cols-3" : "grid-cols-2"} bg-linear-to-r from-[#0033A0]/5 to-[#FCD116]/5 p-1`}
        >
          {isAdmin && (
            <TabsTrigger
              id="general-tab-trigger"
              value="general"
              className="flex items-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white cursor-pointer"
            >
              <SlidersIcon className="w-4 h-4" />
              General
            </TabsTrigger>
          )}
          <TabsTrigger
            id="profile-tab-trigger"
            value="profile"
            className="flex items-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white cursor-pointer"
          >
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger
            id="security-tab-trigger"
            value="security"
            className="flex items-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white cursor-pointer"
          >
            <Shield className="w-4 h-4" />
            Security
          </TabsTrigger>
        </TabsList>
        <GeneralTab
          isAdmin={isAdmin}
          handleSaveThresholds={handleSaveThresholds}
          thresholdSettings={thresholdSettings}
        />
        <ProfileTab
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
        />
      </Tabs>
    </div>
  );
}
