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

  const errorMessage = loginError ? getErrorMessage(loginError) : null;

  return (
    <Card className="shadow-2xl border-0">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-center">Welcome Back</CardTitle>
        <CardDescription className="text-center">
          Log in to access the evaluation dashboard
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4" noValidate>
          <div onBlur={handleEmailBlur}>
            <LoginEmail
              email={email}
              setEmail={handleEmailChange}
              emailError={touched.email ? emailError : ""}
            />
          </div>

          <div onBlur={handlePasswordBlur}>
            <LoginPassword
              password={password}
              setPassword={handlePasswordChange}
              passwordError={touched.password ? passwordError : ""}
            />
          </div>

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
            className="w-full h-11 bg-primary hover:bg-primary/90"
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
              className="text-primary p-0 h-auto font-normal"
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
