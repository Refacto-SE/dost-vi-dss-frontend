import { Card, TabsContent } from "@/components/ui";
import { PasswordData, SystemSettings } from "@/types/settings";
import { ChangePassword } from "./ChangePassword";
import { SessionMgmt } from "./SessionMgmt";

interface SecurityTabProps {
  passwordData: PasswordData;
  setPasswordData: React.Dispatch<React.SetStateAction<PasswordData>>;
  handleChangePassword: (
    passwordData: PasswordData,
    setPasswordData: React.Dispatch<React.SetStateAction<PasswordData>>
  ) => void;
  systemSettings: SystemSettings;
  setSystemSettings: (data: SystemSettings) => void;
  isAdmin: boolean;
}

export function SecurityTab({
  passwordData,
  setPasswordData,
  handleChangePassword,
  systemSettings,
  setSystemSettings,
  isAdmin,
}: SecurityTabProps) {
  return (
    <div>
      <TabsContent value="security" className="space-y-6">
        <Card className="border-[#0033A0]/20 shadow-md">
          <div className="flex justify-between gap-6">
            <ChangePassword
              passwordData={passwordData}
              setPasswordData={setPasswordData}
              handleChangePassword={handleChangePassword}
            />
            <SessionMgmt
              systemSettings={systemSettings}
              setSystemSettings={setSystemSettings}
              role={isAdmin}
            />
          </div>
        </Card>
      </TabsContent>
    </div>
  );
}
