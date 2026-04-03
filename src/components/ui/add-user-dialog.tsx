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
import { UserPlus, ChevronRight, ChevronLeft, Loader2 } from "lucide-react";
import { SignupData } from "@/types/auth/auth.types";
import { cn } from "@/lib/utils";
import {
  Step1PersonalInfo,
  Step2OfficeRole,
} from "@/components/ui/add-user-dialog-steps";
import { validateEmail } from "@/utils/user-management/userManagementHelper";

interface AddUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  newUser: SignupData;
  setNewUser: (user: SignupData) => void;
  onAddUser: () => void;
  isSubmitting?: boolean;
}

export function AddUserDialog({
  open,
  onOpenChange,
  newUser,
  setNewUser,
  onAddUser,
  isSubmitting = false,
}: AddUserDialogProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 2;

  const handleOpenChange = (newOpen: boolean) => {
    if (isSubmitting && !newOpen) return;
    if (newOpen) setStep(1);
    onOpenChange(newOpen);
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const isStepValid = () => {
    if (step === 1) {
      const emailValid = newUser.email?.trim()
        ? !validateEmail(newUser.email).errorMessage
        : false;
      return (
        newUser.firstName?.trim() && newUser.lastName?.trim() && emailValid
      );
    }
    if (step === 2) {
      return newUser.office?.trim() && newUser.position?.trim();
    }
    return true;
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          className="cursor-pointer bg-primary hover:bg-primary/90"
          data-tour="add-user-button"
        >
          <UserPlus className="w-4 h-4 mr-2" /> Add New User
        </Button>
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-[500px]"
        onEscapeKeyDown={(event) => {
          if (isSubmitting) event.preventDefault();
        }}
        onInteractOutside={(event) => {
          if (isSubmitting) event.preventDefault();
        }}
      >
        <DialogHeader className="pr-12">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Step {step} of {totalSteps}
            </span>
            <div className="flex gap-1.5 pr-2">
              {[1, 2].map((s) => (
                <div
                  key={s}
                  className={cn(
                    "h-1.5 w-8 rounded-full transition-colors",
                    s <= step ? "bg-primary" : "bg-primary/10"
                  )}
                />
              ))}
            </div>
          </div>
          <DialogTitle>
            {step === 1 && "Personal Information"}
            {step === 2 && "Office & Role"}
          </DialogTitle>
          <DialogDescription>
            {step === 1 && "Start by identifying the new user"}
            {step === 2 && "Specify their workspace and permissions"}
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 min-h-[280px]">
          {step === 1 && (
            <Step1PersonalInfo newUser={newUser} setNewUser={setNewUser} />
          )}
          {step === 2 && (
            <Step2OfficeRole newUser={newUser} setNewUser={setNewUser} />
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={isSubmitting}
              className="cursor-pointer px-4"
              size="sm"
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Back
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
              className="cursor-pointer border-muted-foreground/20 px-4"
            >
              Cancel
            </Button>
          )}

          {step < totalSteps ? (
            <Button
              type="button"
              onClick={nextStep}
              disabled={!isStepValid()}
              className="ml-auto cursor-pointer bg-primary px-6 hover:bg-primary/90"
            >
              Next Step <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={onAddUser}
              disabled={!isStepValid() || isSubmitting}
              className="ml-auto cursor-pointer bg-primary px-6 shadow-md hover:bg-primary/90"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Completing...
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 mr-2" /> Complete Registration
                </>
              )}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
