"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Label,
} from "@/components/ui";
import { PasswordInput } from "./PasswordInput";
import { useForceChangePassword } from "@/hooks/auth";
import { useAuth } from "@/contexts/auth.context";
import { getErrorMessage } from "@/lib/errors";

type FormErrors = {
  currentPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
};

const MIN_PASSWORD_LENGTH = 8;
const FIRST_LOGIN_NOTICE =
  "Because this is your first time logging in, you must set a new secure password before continuing.";

function getPasswordCriteria(password: string) {
  return {
    minLength: password.length >= MIN_PASSWORD_LENGTH,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
}

function validatePasswords(
  currentPassword: string,
  newPassword: string,
  confirmNewPassword: string
): FormErrors {
  const errors: FormErrors = {};

  if (!currentPassword) {
    errors.currentPassword = "Temporary password is required.";
  }

  if (!newPassword) {
    errors.newPassword = "New password is required.";
  } else if (newPassword.length < MIN_PASSWORD_LENGTH) {
    errors.newPassword = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  } else {
    const criteria = getPasswordCriteria(newPassword);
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

  if (!confirmNewPassword) {
    errors.confirmNewPassword = "Please confirm your new password.";
  } else if (newPassword !== confirmNewPassword) {
    errors.confirmNewPassword = "Passwords do not match.";
  }

  return errors;
}

export function ChangePasswordForm() {
  const router = useRouter();
  const { setAccessToken, setRequiresPasswordChange } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const {
    mutate: forceChangePassword,
    isPending,
    error,
  } = useForceChangePassword({
    onSuccess: (response) => {
      setAccessToken(response.data.data.access_token);
      setRequiresPasswordChange(false);
      router.push("/dashboard");
    },
  });

  const errorMessage = useMemo(() => {
    if (!error) return null;
    return getErrorMessage(error);
  }, [error]);

  const handleNewPasswordBlur = () => {
    setTouched((prev) => ({ ...prev, newPassword: true }));
    const validation = validatePasswords(
      currentPassword,
      newPassword,
      confirmNewPassword
    );
    setErrors((prev) => ({ ...prev, newPassword: validation.newPassword }));
  };

  const handleConfirmPasswordBlur = () => {
    setTouched((prev) => ({ ...prev, confirmPassword: true }));
    const validation = validatePasswords(
      currentPassword,
      newPassword,
      confirmNewPassword
    );
    setErrors((prev) => ({
      ...prev,
      confirmNewPassword: validation.confirmNewPassword,
    }));
  };

  const handleCurrentPasswordBlur = () => {
    setTouched((prev) => ({ ...prev, currentPassword: true }));
    const validation = validatePasswords(
      currentPassword,
      newPassword,
      confirmNewPassword
    );
    setErrors((prev) => ({
      ...prev,
      currentPassword: validation.currentPassword,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setTouched({
      currentPassword: true,
      newPassword: true,
      confirmPassword: true,
    });

    const validationErrors = validatePasswords(
      currentPassword,
      newPassword,
      confirmNewPassword
    );
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    forceChangePassword({
      currentPassword,
      newPassword,
      confirmPassword: confirmNewPassword,
    });
  };

  const handleCurrentPasswordChange = (value: string) => {
    setCurrentPassword(value);

    if (
      errors.currentPassword ||
      errors.newPassword ||
      errors.confirmNewPassword
    ) {
      setErrors(validatePasswords(value, newPassword, confirmNewPassword));
    }
  };

  const handleNewPasswordChange = (value: string) => {
    setNewPassword(value);

    if (
      errors.currentPassword ||
      errors.newPassword ||
      errors.confirmNewPassword
    ) {
      setErrors(validatePasswords(currentPassword, value, confirmNewPassword));
    }
  };

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmNewPassword(value);

    if (
      errors.currentPassword ||
      errors.newPassword ||
      errors.confirmNewPassword
    ) {
      setErrors(validatePasswords(currentPassword, newPassword, value));
    }
  };

  return (
    <Card className="shadow-2xl border-0 sm:p-4">
      <CardHeader className="space-y-4 pb-6">
        <CardTitle className="text-2xl text-center">Change Password</CardTitle>
        <CardDescription className="text-center text-sm text-balance text-muted-foreground leading-relaxed">
          {FIRST_LOGIN_NOTICE}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="space-y-3">
            <Label htmlFor="current-password">Temporary Password</Label>
            <PasswordInput
              id="current-password"
              value={currentPassword}
              onChange={(event) =>
                handleCurrentPasswordChange(event.target.value)
              }
              onBlur={handleCurrentPasswordBlur}
              placeholder="Enter your temporary password"
              aria-invalid={Boolean(
                errors.currentPassword && touched.currentPassword
              )}
              autoComplete="current-password"
            />
            {errors.currentPassword && touched.currentPassword ? (
              <p className="text-sm text-destructive">
                {errors.currentPassword}
              </p>
            ) : null}
          </div>

          <div className="space-y-3">
            <Label htmlFor="new-password">New Password</Label>
            <PasswordInput
              id="new-password"
              value={newPassword}
              onChange={(event) => handleNewPasswordChange(event.target.value)}
              onBlur={handleNewPasswordBlur}
              placeholder="Enter your new password"
              aria-invalid={Boolean(errors.newPassword && touched.newPassword)}
              autoComplete="new-password"
            />
            {errors.newPassword && touched.newPassword ? (
              <p className="text-sm text-destructive">{errors.newPassword}</p>
            ) : null}
          </div>

          <div className="space-y-3">
            <Label htmlFor="confirm-new-password">Confirm New Password</Label>
            <PasswordInput
              id="confirm-new-password"
              value={confirmNewPassword}
              onChange={(event) =>
                handleConfirmPasswordChange(event.target.value)
              }
              onBlur={handleConfirmPasswordBlur}
              placeholder="Re-enter your new password"
              aria-invalid={Boolean(
                errors.confirmNewPassword && touched.confirmPassword
              )}
              autoComplete="new-password"
            />
            {(errors.confirmNewPassword || errors.newPassword) &&
            touched.confirmPassword ? (
              <p className="text-sm text-destructive">
                {errors.confirmNewPassword || "Passwords do not match."}
              </p>
            ) : null}
          </div>

          {errorMessage && (
            <Alert className="border-destructive/50 bg-destructive/10">
              <AlertCircle className="h-4 w-4 text-destructive" />
              <AlertDescription className="text-destructive">
                {errorMessage}
              </AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full mt-4" disabled={isPending}>
            {isPending ? "Updating Password..." : "Set New Password"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
