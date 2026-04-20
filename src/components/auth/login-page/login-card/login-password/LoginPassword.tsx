"use client";

import { useState } from "react";
import { Label, Input, Button } from "@/components/ui";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoginPasswordProps {
  password: string;
  setPassword: (value: string) => void;
  passwordError: string;
  onBlur?: () => void;
}

export default function LoginPassword({
  password,
  setPassword,
  passwordError,
  onBlur,
}: LoginPasswordProps) {
  const [showPassword, setShowPassword] = useState(false);
  const hasError = !!passwordError;

  return (
    <div className="space-y-2">
      <Label htmlFor="password" className={cn(hasError && "text-red-600")}>
        Password
      </Label>
      <div className="relative">
        <Input
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={onBlur}
          required
          autoComplete="current-password"
          aria-invalid={hasError}
          aria-describedby={hasError ? "password-error" : undefined}
          className={cn(
            "h-11 pr-10",
            hasError && "border-red-500 focus-visible:ring-red-500"
          )}
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="absolute right-0 top-0 h-11 cursor-pointer px-3 hover:bg-transparent"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4 text-gray-500" />
          ) : (
            <Eye className="h-4 w-4 text-gray-500" />
          )}
        </Button>
      </div>
      {hasError && (
        <p
          id="password-error"
          className="text-sm text-red-600 flex items-center gap-1"
        >
          <svg
            className="h-4 w-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
              clipRule="evenodd"
            />
          </svg>
          {passwordError}
        </p>
      )}
    </div>
  );
}
