"use client";

import { useState } from "react";
import { emailRegex, passwordRegex } from "@/utils/login/loginValidators";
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
// import { useRouter } from "next/navigation";

export default function LoginCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    let valid = true;
    if (email.trim() === "") {
      setEmailError("Email is required.");
      valid = false;
    } else if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    } else {
      setEmailError("");
    }

    if (password.trim() === "") {
      setPasswordError("Password is required.");
      valid = false;
    } else if (!passwordRegex.test(password)) {
      setPasswordError("Password must be at least 8 characters long.");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (!valid) {
      return;
    }
    setIsLoading(true);
    console.log("Log in button clicked. Add dashboard path here");
    // router.push("/dashboard");
  };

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
          <LoginEmail
            email={email}
            setEmail={setEmail}
            emailError={emailError}
          />

          <LoginPassword
            password={password}
            setPassword={setPassword}
            passwordError={passwordError}
          />

          {error && (
            <Alert className="border-destructive bg-red-50">
              <AlertDescription className="text-destructive">
                {error}
              </AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="w-full h-11 bg-primary hover:bg-primary/90"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Log In"}
          </Button>

          <div className="text-center">
            <Button variant="link" className="text-primary p-0">
              Forgot password?
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
