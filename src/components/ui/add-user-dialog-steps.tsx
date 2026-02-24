"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SignupData } from "@/types/auth/auth.types";
import { Eye, EyeOff } from "lucide-react";
import {
  getPasswordChecks,
  toTitleCase,
  validateEmail,
} from "@/utils/user-management";
import { PASSWORD_VALIDATION_HINTS } from "@/constant/user-management";

interface StepProps {
  newUser: SignupData;
  setNewUser: (user: SignupData) => void;
}

interface Step3Props extends StepProps {
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
}

export function Step1PersonalInfo({ newUser, setNewUser }: StepProps) {
  const [emailError, setEmailError] = useState<string | undefined>();

  const handleEmailChange = (value: string) => {
    setNewUser({ ...newUser, email: value });
    if (value.trim()) {
      const validation = validateEmail(value);
      setEmailError(validation.errorMessage);
    } else {
      setEmailError(undefined);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="firstName">
          First Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="firstName"
          placeholder="John"
          maxLength={20}
          value={newUser.firstName || ""}
          onChange={(e) =>
            setNewUser({ ...newUser, firstName: toTitleCase(e.target.value) })
          }
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="lastName">
          Last Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="lastName"
          placeholder="Doe"
          maxLength={20}
          value={newUser.lastName || ""}
          onChange={(e) =>
            setNewUser({ ...newUser, lastName: toTitleCase(e.target.value) })
          }
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">
          Email Address <span className="text-red-500">*</span>
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="john.doe@dost.gov.ph"
          maxLength={100}
          value={newUser.email || ""}
          onChange={(e) => handleEmailChange(e.target.value)}
          className={emailError ? "border-red-500" : ""}
        />
        {emailError && <p className="text-xs text-red-500">{emailError}</p>}
      </div>
    </div>
  );
}

export function Step2OfficeRole({ newUser, setNewUser }: StepProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="office">
          Office / Department <span className="text-red-500">*</span>
        </Label>
        <Input
          id="office"
          placeholder="e.g., Regional Office"
          value={newUser.office || ""}
          onChange={(e) => setNewUser({ ...newUser, office: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="position">
          Position <span className="text-red-500">*</span>
        </Label>
        <Input
          id="position"
          placeholder="e.g., Regional Director"
          value={newUser.position || ""}
          onChange={(e) => setNewUser({ ...newUser, position: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="role">
          User Role <span className="text-red-500">*</span>
        </Label>
        <Select
          value={newUser.role || "EVALUATOR"}
          onValueChange={(value) =>
            setNewUser({
              ...newUser,
              role: value as "ADMIN" | "EVALUATOR",
            })
          }
        >
          <SelectTrigger id="role" className="w-full">
            <SelectValue placeholder="Select a role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="EVALUATOR">Evaluator</SelectItem>
            <SelectItem value="ADMIN">Administrator</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export function Step3AccountSecurity({
  newUser,
  setNewUser,
  showPassword,
  setShowPassword,
}: Step3Props) {
  const password = newUser.password ?? "";
  const passwordChecks = getPasswordChecks(password);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="password">
          Login Password <span className="text-red-500">*</span>
        </Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            value={newUser.password || ""}
            minLength={8}
            maxLength={20}
            className="pr-10"
            onChange={(e) => {
              setNewUser({
                ...newUser,
                password: e.target.value,
              });
            }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
        <p className="text-[10px] text-muted-foreground mt-1">
          Password must be 8-20 characters with at least one number.
        </p>
        <div className="mt-2 space-y-1">
          <p
            className={`text-[10px] ${passwordChecks.isLengthValid ? "text-green-600" : "text-muted-foreground"}`}
          >
            • {PASSWORD_VALIDATION_HINTS[0]}
          </p>
          <p
            className={`text-[10px] ${passwordChecks.hasNumber ? "text-green-600" : "text-muted-foreground"}`}
          >
            • {PASSWORD_VALIDATION_HINTS[1]}
          </p>
        </div>
      </div>
    </div>
  );
}
