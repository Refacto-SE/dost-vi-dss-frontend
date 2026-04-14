"use client";

import { useState } from "react";
import { getEmailError, validatePassword } from "@/utils/login/loginValidators";
import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { LoginEmail } from "./login-email";
import { LoginPassword } from "./login-password";
import { useLogin } from "@/hooks/auth";
import { getErrorMessage } from "@/lib/errors";
import { AlertCircle } from "lucide-react";

const EXPIRED_INVITATION_MESSAGE =
  "Invitation has expired. Please contact your administrator.";

function isExpiredInvitationError(error: unknown): boolean {
  const normalizedKnownCodes = [
    "EXPIRED",
    "INVITATION_EXPIRED",
    "TEMPORARY_PASSWORD_EXPIRED",
  ];

  if (typeof error === "string") {
    return normalizedKnownCodes.includes(error.toUpperCase());
  }

  if (typeof error !== "object" || error === null) {
    return false;
  }

  const apiError = error as Record<string, unknown>;

  const codeCandidates = [
    apiError.code,
    apiError.errorCode,
    typeof apiError.meta === "object" && apiError.meta !== null
      ? (apiError.meta as Record<string, unknown>).code
      : undefined,
  ];

  const hasKnownCode = codeCandidates.some(
    (code) =>
      typeof code === "string" &&
      normalizedKnownCodes.includes(code.toUpperCase())
  );
  if (hasKnownCode) {
    return true;
  }

  const messageCandidates = [
    apiError.message,
    typeof apiError.error === "string" ? apiError.error : undefined,
  ];

  return messageCandidates.some((message) => {
    if (typeof message !== "string") return false;

    const normalized = message.toLowerCase();
    return (
      normalized.includes("expired") &&
      (normalized.includes("temporary password") ||
        normalized.includes("invitation"))
    );
  });
}

export default function LoginCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [touched, setTouched] = useState({ email: false, password: false });

  const { mutate: login, isPending, error: loginError } = useLogin();

  const handleEmailBlur = () => {
    setTouched((prev) => ({ ...prev, email: true }));
    const error = getEmailError(email);
    setEmailError(error);
  };

  const handlePasswordBlur = () => {
    setTouched((prev) => ({ ...prev, password: true }));
    const validation = validatePassword(password);
    setPasswordError(validation.message);
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    // Clear error when user starts typing
    if (emailError && touched.email) {
      const error = getEmailError(value);
      setEmailError(error);
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (passwordError && touched.password) {
      const validation = validatePassword(value);
      setPasswordError(validation.message);
    }
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setTouched({ email: true, password: true });

    const emailValidationError = getEmailError(email);
    setEmailError(emailValidationError);

    const passwordValidation = validatePassword(password);
    setPasswordError(passwordValidation.message);

    if (emailValidationError || !passwordValidation.isValid) {
      return;
    }

    login({ email: email.trim(), password });
  };

  const errorMessage = loginError
    ? isExpiredInvitationError(loginError)
      ? EXPIRED_INVITATION_MESSAGE
      : getErrorMessage(loginError)
    : null;

  return (
    <Card className="border border-white/60 bg-white/95 shadow-xl backdrop-blur-sm">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-center tracking-tight">
          Welcome Back
        </CardTitle>
        <CardDescription className="text-center">
          Log in to access the evaluation dashboard
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4" noValidate>
          <LoginEmail
            email={email}
            setEmail={handleEmailChange}
            emailError={touched.email ? emailError : ""}
            onBlur={handleEmailBlur}
          />

          <LoginPassword
            password={password}
            setPassword={handlePasswordChange}
            passwordError={touched.password ? passwordError : ""}
            onBlur={handlePasswordBlur}
          />

          {errorMessage && (
            <Alert className="border-destructive/50 bg-destructive/10">
              <AlertCircle className="h-4 w-4 text-destructive" />
              <AlertDescription className="text-destructive">
                {errorMessage}
              </AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="h-11 w-full cursor-pointer bg-primary shadow-sm transition-all duration-200 hover:bg-primary/90 hover:shadow-md"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Logging in...
              </>
            ) : (
              "Log In"
            )}
          </Button>

          <div className="text-center">
            <Button
              type="button"
              variant="link"
              className="h-auto p-0 font-normal text-primary"
              disabled={isPending}
            >
              Forgot password?
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
