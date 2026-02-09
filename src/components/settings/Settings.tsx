"use client";

import { User, Shield, Sliders as SlidersIcon } from "lucide-react";
import { useAuth } from "@/contexts/auth.context";
import { Tabs, TabsList, TabsTrigger } from "../ui";
import { SettingsHeader } from "./settings-header";
import { GeneralTab } from "./general-tab";
import { ProfileTab } from "./profile-tab";
import { SecurityTab } from "./security-tab";
import { useSettings } from "@/hooks/settings";
import {
  handleChangePassword,
  handleSaveProfile,
  handleSaveThresholds,
} from "@/utils/settings";
import { useState } from "react";
import { UserProfile } from "@/types/auth";
import {
  emptyProfile,
  emptySystemSettings,
  emptyThresholdSettings,
  emptyPasswordData,
} from "@/utils/settings";

export function Settings() {
  const isAdmin = true;
  // const { isAdmin } = useAuth();
  const { data: settingsData } = useSettings();
  const [userProfile, setUserProfile] = useState<UserProfile>(
    settingsData?.profile ?? emptyProfile
  );
  const [systemSettings, setSystemSettings] = useState(
    settingsData?.system ?? emptySystemSettings
  );
  const [thresholdSettings, setThresholdSettings] = useState(
    settingsData?.threshold ?? emptyThresholdSettings
  );
  const [passwordData, setPasswordData] = useState(
    settingsData?.password ?? emptyPasswordData
  );

  return (
    <div className="space-y-6">
      <SettingsHeader />

      <Tabs
        defaultValue={isAdmin ? "general" : "profile"}
        className="space-y-6"
      >
        <TabsList
          className={`grid w-full ${isAdmin ? "grid-cols-3" : "grid-cols-2"} bg-gradient-to-r from-[#0033A0]/5 to-[#FCD116]/5 p-1`}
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
        <GeneralTab
          isAdmin={isAdmin}
          handleSaveThresholds={handleSaveThresholds}
          thresholdSettings={thresholdSettings}
          setThresholdSettings={setThresholdSettings}
        />
        <ProfileTab
          userProfile={userProfile}
          setUserProfile={setUserProfile}
          handleSaveProfile={handleSaveProfile}
        />
        <SecurityTab
          passwordData={passwordData}
          setPasswordData={setPasswordData}
          handleChangePassword={handleChangePassword}
          systemSettings={systemSettings}
          setSystemSettings={setSystemSettings}
        />
      </Tabs>
    </div>
  );
}
