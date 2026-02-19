"use client";

import { User, Shield, Sliders as SlidersIcon } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../ui";
import { SettingsHeader } from "./settings-header";
// import { GeneralTab } from "./general-tab";
import { ProfileTab } from "./profile-tab";
// import { SecurityTab } from "./security-tab";
import { useSettings } from "@/hooks/settings";
import {
  // handleChangePassword,
  handleSaveProfile,
  // handleSaveThresholds,
} from "@/utils/settings";
import { useState } from "react";
import { UserProfile } from "@/types/auth";
import {
  // mockPasswordData,
  // mockSystemSettings,
  // mockThresholdSettings,
  mockUserProfile,
} from "@/data/mockDataSettings";
import { SettingsSkeleton } from "./SettingsSkeleton";
import { useAuth } from "@/contexts/auth.context";
import { allSettingsData } from "@/types/settings";

export function Settings() {
  const { user } = useAuth();

  const isAdmin = user?.role === "ADMIN";

  const { data: settingsData, isLoading } = useSettings();

  const userData = allSettingsData(settingsData ?? mockUserProfile);

  const [userProfile, setUserProfile] = useState<UserProfile>(userData.profile);
  // const [systemSettings, setSystemSettings] = useState(
  //   settingsData?.system ?? mockSystemSettings
  // );
  // const [thresholdSettings, setThresholdSettings] = useState(
  //   settingsData?.threshold ?? mockThresholdSettings
  // );
  // const [passwordData, setPasswordData] = useState(
  //   settingsData?.password ?? mockPasswordData
  // );

  if (isLoading) {
    return <SettingsSkeleton />;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-5 pt-5">
      <SettingsHeader />

      <Tabs
        defaultValue={isAdmin ? "general" : "profile"}
        className="space-y-6"
      >
        <TabsList
          className={`grid w-full ${isAdmin ? "grid-cols-3" : "grid-cols-2"} bg-linear-to-r from-[#0033A0]/5 to-[#FCD116]/5 p-1`}
        >
          {isAdmin && (
            <TabsTrigger
              value="general"
              className="flex items-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white"
            >
              <SlidersIcon className="w-4 h-4" />
              General
            </TabsTrigger>
          )}
          <TabsTrigger
            value="profile"
            className="flex items-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white"
          >
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="flex items-center gap-2 data-[state=active]:bg-[#0033A0] data-[state=active]:text-white"
          >
            <Shield className="w-4 h-4" />
            Security
          </TabsTrigger>
        </TabsList>
        {/* <GeneralTab
          isAdmin={isAdmin}
          handleSaveThresholds={handleSaveThresholds}
          thresholdSettings={thresholdSettings}
          setThresholdSettings={setThresholdSettings}
        /> */}
        <ProfileTab
          userProfile={userProfile}
          setUserProfile={setUserProfile}
          handleSaveProfile={handleSaveProfile}
        />
        {/* <SecurityTab
          passwordData={passwordData}
          setPasswordData={setPasswordData}
          handleChangePassword={handleChangePassword}
          systemSettings={systemSettings}
          setSystemSettings={setSystemSettings}
          isAdmin={isAdmin}
        /> */}
      </Tabs>
    </div>
  );
}
