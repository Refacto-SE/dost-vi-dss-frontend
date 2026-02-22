import { Lock } from "lucide-react";
import {
  Button,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@/components/ui";
import { PasswordData } from "@/types/settings";

interface ChangePasswordProps {
  passwordData: PasswordData;
  setPasswordData: React.Dispatch<React.SetStateAction<PasswordData>>;
  handleChangePassword: (
    passwordData: PasswordData,
    setPasswordData: React.Dispatch<React.SetStateAction<PasswordData>>
  ) => void;
  isPending: boolean;
}

export function ChangePassword({
  passwordData,
  setPasswordData,
  handleChangePassword,
  isPending,
}: ChangePasswordProps) {
  return (
    <div className="w-1/2">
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
            onClick={() => handleChangePassword(passwordData, setPasswordData)}
            disabled={isPending}
            className="w-full bg-[#0033A0] hover:bg-[#0033A0]/90"
          >
            <Lock className="w-4 h-4 mr-2" />
            {isPending ? "Changing..." : "Change Password"}
          </Button>
        </div>
      </CardContent>
    </div>
  );
}
