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
import { toTitleCase, validateEmail } from "@/utils/user-management";

interface StepProps {
  newUser: SignupData;
  setNewUser: (user: SignupData) => void;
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
          maxLength={100}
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
          maxLength={50}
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
