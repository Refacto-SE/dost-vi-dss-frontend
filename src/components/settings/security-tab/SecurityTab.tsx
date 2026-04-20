import { Card, TabsContent } from "@/components/ui";
import { PasswordData, SystemSettings } from "@/types/settings";
import { ChangePassword } from "./ChangePassword";
import { SessionMgmt } from "./SessionMgmt";
import { useEffect, useState } from "react";

interface SecurityTabProps {
  passwordData: PasswordData;
  handleChangePassword: (
    passwordData: PasswordData,
    setPasswordData: React.Dispatch<React.SetStateAction<PasswordData>>
  ) => void;
  systemSettings: SystemSettings;
  isAdmin: boolean;
  isPending: boolean;
  onSessionTimeoutChange: (nextTimeout: number) => Promise<void>;
  isSavingSessionTimeout: boolean;
}

export function SecurityTab({
  passwordData,
  handleChangePassword,
  systemSettings,
  isAdmin,
  isPending,
  onSessionTimeoutChange,
  isSavingSessionTimeout,
}: SecurityTabProps) {
  const [password, setPassword] = useState(passwordData);
  const [system, setSystem] = useState(systemSettings);

  useEffect(() => {
    setSystem(systemSettings);
  }, [systemSettings]);

  const handleSessionTimeoutChange = async (nextTimeout: number) => {
    const previousTimeout = system.sessionTimeout;

    setSystem((prev) => ({
      ...prev,
      sessionTimeout: nextTimeout,
    }));

    try {
      await onSessionTimeoutChange(nextTimeout);
    } catch {
      setSystem((prev) => ({
        ...prev,
        sessionTimeout: previousTimeout,
      }));
    }
  };

  return (
    <div id="settings-security-tab">
      <TabsContent value="security" className="space-y-6">
        <Card className="min-h-100 border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
          <div className="flex flex-col gap-6 md:flex-row md:justify-between">
            <ChangePassword
              passwordData={password}
              setPasswordData={setPassword}
              handleChangePassword={handleChangePassword}
              isPending={isPending}
            />
            <SessionMgmt
              systemSettings={system}
              onSessionTimeoutChange={handleSessionTimeoutChange}
              role={isAdmin}
              isSaving={isSavingSessionTimeout}
            />
          </div>
        </Card>
      </TabsContent>
    </div>
  );
}
