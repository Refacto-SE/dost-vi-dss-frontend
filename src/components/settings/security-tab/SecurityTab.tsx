import { Card, TabsContent } from "@/components/ui";
import { PasswordData, SystemSettings } from "@/types/settings";
import { ChangePassword } from "./ChangePassword";
import { SessionMgmt } from "./SessionMgmt";
import { useState } from "react";

interface SecurityTabProps {
  passwordData: PasswordData;
  handleChangePassword: (
    passwordData: PasswordData,
    setPasswordData: React.Dispatch<React.SetStateAction<PasswordData>>
  ) => void;
  systemSettings: SystemSettings;
  isAdmin: boolean;
  isPending: boolean;
}

export function SecurityTab({
  passwordData,
  handleChangePassword,
  systemSettings,
  isAdmin,
  isPending,
}: SecurityTabProps) {
  const [password, setPassword] = useState(passwordData);
  const [system, setSystem] = useState(systemSettings);
  return (
    <div id="settings-security-tab">
      <TabsContent value="security" className="space-y-6">
        <Card className="border-[#0033A0]/20 shadow-md min-h-100">
          <div className="flex justify-between gap-6">
            <ChangePassword
              passwordData={password}
              setPasswordData={setPassword}
              handleChangePassword={handleChangePassword}
              isPending={isPending}
            />
            <SessionMgmt
              systemSettings={system}
              setSystemSettings={setSystem}
              role={isAdmin}
            />
          </div>
        </Card>
      </TabsContent>
    </div>
  );
}
