import { Check, Lock, XIcon } from "lucide-react";
import {
  Button,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Separator,
} from "@/components/ui";
import { PasswordData } from "@/types/settings";
import { useState } from "react";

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
  const [isEditing, setIsEditing] = useState(false);
  return (
    <div className="w-1/2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#0033A0] mt-2 mb-5">
          <Lock className="w-5 h-5" />
          Change Password
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="max-w-md space-y-4">
          <div className="mb-10">
            <Label htmlFor="current-password" className="mb-1">
              Current Password
            </Label>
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
          <div className="mt-6">
            <Label htmlFor="new-password" className="mb-1">
              New Password
            </Label>
            <Input
              id="new-password"
              type="password"
              value={passwordData.newPassword}
              onFocus={() => setIsEditing(true)}
              onBlur={() => setIsEditing(false)}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  newPassword: e.target.value,
                })
              }
            />
            {passwordData.newPassword && (
              <div className="mt-1 space-y-1 text-sm text-red-500">
                {passwordData.newPassword.length > 128 && (
                  <p>Password should not exceed 128 characters</p>
                )}
              </div>
            )}
            {isEditing && (
              <ul className="mt-2 space-y-1 text-sm">
                <li
                  className={`flex items-center ${
                    passwordData.newPassword.length >= 8
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {passwordData.newPassword.length >= 8 ? (
                    <Check className="w-4 h-4 mr-1" />
                  ) : (
                    <XIcon className="w-4 h-4 mr-1" />
                  )}
                  At least 8 characters
                </li>
                <li
                  className={`flex items-center ${
                    /\d/.test(passwordData.newPassword)
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {/\d/.test(passwordData.newPassword) ? (
                    <Check className="w-4 h-4 mr-1" />
                  ) : (
                    <XIcon className="w-4 h-4 mr-1" />
                  )}
                  Must contain a number
                </li>
              </ul>
            )}
          </div>
          <div className="mb-10">
            <Label htmlFor="confirm-password" className="mb-1">
              Confirm New Password
            </Label>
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
            {passwordData.confirmPassword &&
              passwordData.confirmPassword !== passwordData.newPassword && (
                <p className="text-sm text-red-500 mt-1">
                  Passwords does not match
                </p>
              )}
          </div>
          <Button
            onClick={() => handleChangePassword(passwordData, setPasswordData)}
            disabled={isPending}
            className="w-full bg-[#0033A0] hover:bg-[#0033A0]/90 cursor-pointer"
          >
            <Lock className="w-4 h-4 mr-2" />
            {isPending ? "Changing..." : "Change Password"}
          </Button>
        </div>
      </CardContent>
    </div>
  );
}
