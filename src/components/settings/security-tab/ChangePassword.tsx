import { Lock } from "lucide-react";
import {
  Button,
  CardContent,
  CardHeader,
  CardTitle,
  Label,
  Separator,
} from "@/components/ui";
import { PasswordInput } from "@/components/auth/change-password/PasswordInput";
import { PasswordData } from "@/types/settings";
import { useState } from "react";

type FormErrors = {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
};

const MIN_PASSWORD_LENGTH = 8;

function getPasswordCriteria(password: string) {
  return {
    minLength: password.length >= MIN_PASSWORD_LENGTH,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
}

function validatePasswords(passwordData: PasswordData): FormErrors {
  const errors: FormErrors = {};

  if (!passwordData.currentPassword) {
    errors.currentPassword = "Current password is required.";
  }

  if (!passwordData.newPassword) {
    errors.newPassword = "New password is required.";
  } else if (passwordData.newPassword.length < MIN_PASSWORD_LENGTH) {
    errors.newPassword = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  } else {
    const criteria = getPasswordCriteria(passwordData.newPassword);
    const isStrongPassword =
      criteria.uppercase &&
      criteria.lowercase &&
      criteria.number &&
      criteria.special;

    if (!isStrongPassword) {
      errors.newPassword =
        "Password must include uppercase, lowercase, number, and special character.";
    }
  }

  if (!passwordData.confirmPassword) {
    errors.confirmPassword = "Please confirm your new password.";
  } else if (passwordData.newPassword !== passwordData.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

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
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const handleBlur = (field: keyof PasswordData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const validation = validatePasswords(passwordData);
    setErrors((prev) => ({ ...prev, [field]: validation[field] }));
  };

  const handlePasswordDataChange = (
    field: keyof PasswordData,
    value: string
  ) => {
    const nextPasswordData = { ...passwordData, [field]: value };
    setPasswordData(nextPasswordData);

    if (
      errors.currentPassword ||
      errors.newPassword ||
      errors.confirmPassword
    ) {
      setErrors(validatePasswords(nextPasswordData));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setTouched({
      currentPassword: true,
      newPassword: true,
      confirmPassword: true,
    });

    const validationErrors = validatePasswords(passwordData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    handleChangePassword(passwordData, setPasswordData);
  };

  return (
    <div className="w-full md:w-1/2">
      <CardHeader>
        <CardTitle className="mt-2 mb-5 flex items-center gap-2 text-primary">
          <Lock className="w-5 h-5" />
          Change Password
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form className="max-w-md space-y-4" onSubmit={handleSubmit} noValidate>
          <div className="mb-10">
            <Label htmlFor="current-password" className="mb-1">
              Current Password
            </Label>
            <PasswordInput
              id="current-password"
              value={passwordData.currentPassword}
              onChange={(event) =>
                handlePasswordDataChange("currentPassword", event.target.value)
              }
              onBlur={() => handleBlur("currentPassword")}
              aria-invalid={Boolean(
                errors.currentPassword && touched.currentPassword
              )}
              autoComplete="current-password"
            />
            {errors.currentPassword && touched.currentPassword ? (
              <p className="text-sm text-destructive mt-1">
                {errors.currentPassword}
              </p>
            ) : null}
          </div>
          <div className="mt-6">
            <Label htmlFor="new-password" className="mb-1">
              New Password
            </Label>
            <PasswordInput
              id="new-password"
              value={passwordData.newPassword}
              onChange={(event) =>
                handlePasswordDataChange("newPassword", event.target.value)
              }
              onBlur={() => handleBlur("newPassword")}
              aria-invalid={Boolean(errors.newPassword && touched.newPassword)}
              autoComplete="new-password"
            />
            {errors.newPassword && touched.newPassword ? (
              <p className="text-sm text-destructive mt-1">
                {errors.newPassword}
              </p>
            ) : null}
          </div>
          <div className="mb-10">
            <Label htmlFor="confirm-password" className="mb-1">
              Confirm New Password
            </Label>
            <PasswordInput
              id="confirm-password"
              value={passwordData.confirmPassword}
              onChange={(event) =>
                handlePasswordDataChange("confirmPassword", event.target.value)
              }
              onBlur={() => handleBlur("confirmPassword")}
              aria-invalid={Boolean(
                errors.confirmPassword && touched.confirmPassword
              )}
              autoComplete="new-password"
            />
            {errors.confirmPassword && touched.confirmPassword ? (
              <p className="text-sm text-destructive mt-1">
                {errors.confirmPassword}
              </p>
            ) : null}
          </div>
          <Button
            type="submit"
            disabled={isPending}
            className="w-full cursor-pointer bg-primary hover:bg-primary/90"
          >
            <Lock className="w-4 h-4 mr-2" />
            {isPending ? "Changing..." : "Change Password"}
          </Button>
        </form>
      </CardContent>
    </div>
  );
}
