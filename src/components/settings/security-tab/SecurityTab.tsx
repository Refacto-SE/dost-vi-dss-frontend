import { Shield, AlertTriangle, Lock } from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  TabsContent,
} from "@/components/ui";
import { PasswordData, SettingsData, SystemSettings } from "@/types/settings";

interface SecurityTabProps {
  passwordData: PasswordData;
  setPasswordData: React.Dispatch<React.SetStateAction<PasswordData>>;
  handleChangePassword: (
    passwordData: PasswordData,
    setPasswordData: React.Dispatch<React.SetStateAction<PasswordData>>
  ) => void;
  systemSettings: SystemSettings;
  setSystemSettings: (data: SystemSettings) => void;
}

export function SecurityTab({
  passwordData,
  setPasswordData,
  handleChangePassword,
  systemSettings,
  setSystemSettings,
}: SecurityTabProps) {
  return (
    <div>
      <TabsContent value="security" className="space-y-6">
        <Card className="border-[#0033A0]/20 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0033A0]">
              <Lock className="w-5 h-5" />
              Change Password
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="max-w-md space-y-4">
              <div>
                <Label htmlFor="current-password">Current Password</Label>
                <Input
                  id="current-password"
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      currentPassword: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <Label htmlFor="new-password">New Password</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value,
                    })
                  }
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Password must be at least 8 characters long
                </p>
              </div>
              <div>
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      confirmPassword: e.target.value,
                    })
                  }
                />
              </div>
              <Button
                onClick={() =>
                  handleChangePassword(passwordData, setPasswordData)
                }
                className="w-full bg-[#0033A0] hover:bg-[#0033A0]/90"
              >
                <Lock className="w-4 h-4 mr-2" />
                Change Password
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#0033A0]/20 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0033A0]">
              <Shield className="w-5 h-5" />
              Session Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Session Timeout</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically log out after inactivity
                </p>
              </div>
              <Select
                value={systemSettings.sessionTimeout.toString()}
                onValueChange={(value) =>
                  setSystemSettings({
                    ...systemSettings,
                    sessionTimeout: parseInt(value),
                  })
                }
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                  <SelectItem value="240">4 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="p-4 bg-[#FCD116]/10 rounded-lg border border-[#FCD116]/40">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#FCD116]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-[#FCD116]" />
                </div>
                <div>
                  <p className="font-medium text-yellow-800">Security Notice</p>
                  <p className="text-sm text-yellow-700 mt-1">
                    Your last login was from IP 192.168.1.100 on January 25,
                    2024 at 10:30 AM.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </div>
  );
}
