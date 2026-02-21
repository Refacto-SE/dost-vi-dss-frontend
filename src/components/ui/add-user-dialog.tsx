"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  UserPlus,
  ChevronRight,
  ChevronLeft,
  Check,
  Eye,
  EyeOff,
} from "lucide-react";
import { SignupData } from "@/types/auth/auth.types";
import { cn } from "@/lib/utils";
import {
  getPasswordChecks,
  isPasswordValid as validatePassword,
} from "@/utils/user management/passwordValidation";
import { PASSWORD_VALIDATION_HINTS } from "@/constant/user-management";

interface AddUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  newUser: SignupData;
  setNewUser: (user: SignupData) => void;
  onAddUser: () => void;
}

export function AddUserDialog({
  open,
  onOpenChange,
  newUser,
  setNewUser,
  onAddUser,
}: AddUserDialogProps) {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const totalSteps = 3;
  const password = newUser.password ?? "";
  const passwordChecks = getPasswordChecks(password);
  const isPasswordValid = validatePassword(password);

  const handleOpenChange = (newOpen: boolean) => {
    if (newOpen) setStep(1);
    if (!newOpen) {
      setShowPassword(false);
    }
    onOpenChange(newOpen);
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const isStepValid = () => {
    if (step === 1) {
      return (
        newUser.firstName?.trim() &&
        newUser.lastName?.trim() &&
        newUser.email?.trim()
      );
    }
    if (step === 2) {
      return newUser.office?.trim() && newUser.position?.trim();
    }
    if (step === 3) {
      return isPasswordValid;
    }
    return true;
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-[#0033A0] hover:bg-[#0033A0]/90">
          <UserPlus className="w-4 h-4 mr-2" /> Add New User
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader className="pr-12">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0033A0]">
              Step {step} of {totalSteps}
            </span>
            <div className="flex gap-1.5 pr-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={cn(
                    "h-1.5 w-8 rounded-full transition-colors",
                    s <= step ? "bg-[#0033A0]" : "bg-[#0033A0]/10"
                  )}
                />
              ))}
            </div>
          </div>
          <DialogTitle>
            {step === 1 && "Personal Information"}
            {step === 2 && "Office & Role"}
            {step === 3 && "Account Security"}
          </DialogTitle>
          <DialogDescription>
            {step === 1 && "Start by identifying the new user"}
            {step === 2 && "Specify their workspace and permissions"}
            {step === 3 && "Set up their access credentials"}
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 min-h-[280px]">
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">
                  First Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="firstName"
                  placeholder="John"
                  value={newUser.firstName || ""}
                  onChange={(e) =>
                    setNewUser({ ...newUser, firstName: e.target.value })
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
                  value={newUser.lastName || ""}
                  onChange={(e) =>
                    setNewUser({ ...newUser, lastName: e.target.value })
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
                  value={newUser.email || ""}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="office">
                  Office / Department <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="office"
                  placeholder="e.g., Regional Office"
                  value={newUser.office || ""}
                  onChange={(e) =>
                    setNewUser({ ...newUser, office: e.target.value })
                  }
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
                  onChange={(e) =>
                    setNewUser({ ...newUser, position: e.target.value })
                  }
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
          )}

          {step === 3 && (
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
                    maxLength={8}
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
                    onClick={() => setShowPassword((previous) => !previous)}
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">
                  Must be exactly 8 characters with at least one letter and one
                  number. Special characters allowed.
                </p>
                <div className="mt-2 space-y-1">
                  <p
                    className={`text-[10px] ${passwordChecks.isExactLength ? "text-green-600" : "text-muted-foreground"}`}
                  >
                    • {PASSWORD_VALIDATION_HINTS[0]}
                  </p>
                  <p
                    className={`text-[10px] ${passwordChecks.hasLetter ? "text-green-600" : "text-muted-foreground"}`}
                  >
                    • {PASSWORD_VALIDATION_HINTS[1]}
                  </p>
                  <p
                    className={`text-[10px] ${passwordChecks.hasNumber ? "text-green-600" : "text-muted-foreground"}`}
                  >
                    • {PASSWORD_VALIDATION_HINTS[2]}
                  </p>
                </div>
              </div>
              <div className="pt-4 p-4 rounded-lg bg-blue-50 border border-blue-100 dark:bg-blue-900/10 dark:border-blue-900/20">
                <div className="flex gap-3">
                  <div className="shrink-0 h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center text-white">
                    <Check className="h-3 w-3" />
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-blue-900 dark:text-blue-200">
                      Ready to Create
                    </h5>
                    <p className="text-[10px] text-blue-700/80 dark:text-blue-300/80">
                      All required information for{" "}
                      <strong>
                        {newUser.firstName} {newUser.lastName}
                      </strong>{" "}
                      has been collected.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              className="px-4"
              size="sm"
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Back
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="px-4 border-muted-foreground/20"
            >
              Cancel
            </Button>
          )}

          {step < totalSteps ? (
            <Button
              type="button"
              onClick={nextStep}
              disabled={!isStepValid()}
              className="px-6 bg-[#0033A0] hover:bg-[#0033A0]/90 ml-auto"
            >
              Next Step <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={onAddUser}
              disabled={!isStepValid()}
              className="px-6 bg-[#0033A0] hover:bg-[#0033A0]/90 ml-auto shadow-md"
            >
              <UserPlus className="w-4 h-4 mr-2" /> Complete Registration
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
