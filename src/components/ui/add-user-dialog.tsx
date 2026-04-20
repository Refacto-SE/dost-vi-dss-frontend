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
          className="min-h-10 w-full cursor-pointer bg-primary hover:bg-primary/90 sm:min-h-9 sm:w-auto"
          data-tour="add-user-button"
        >
          <UserPlus className="mr-2 h-4 w-4" /> Add New User
        </Button>
      </DialogTrigger>
      <DialogContent
        className="w-[calc(100%-2rem)] max-w-[calc(100%-2rem)] gap-2 p-3 max-h-[min(82dvh,calc(100vh-2.5rem))] overflow-y-auto sm:max-h-[90dvh] sm:w-full sm:max-w-[500px] sm:gap-4 sm:p-6"
        onEscapeKeyDown={(event) => {
          if (isSubmitting) event.preventDefault();
        }}
        onInteractOutside={(event) => {
          if (isSubmitting) event.preventDefault();
        }}
      >
        <DialogHeader className="space-y-0.5 pr-9 sm:space-y-1.5 sm:pr-12">
          <div className="mb-0.5 flex items-center justify-between sm:mb-2">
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
          <DialogTitle className="text-[0.9375rem] font-semibold leading-snug sm:text-lg">
            {step === 1 && "Personal Information"}
            {step === 2 && "Office & Role"}
          </DialogTitle>
          <DialogDescription className="text-[11px] leading-tight sm:text-sm sm:leading-normal">
            {step === 1 && "Start by identifying the new user"}
            {step === 2 && "Specify their workspace and permissions"}
          </DialogDescription>
        </DialogHeader>

        <div className="min-h-0 py-2 sm:min-h-[260px] sm:py-6">
          {step === 1 && (
            <Step1PersonalInfo newUser={newUser} setNewUser={setNewUser} />
          )}
          {step === 2 && (
            <Step2OfficeRole newUser={newUser} setNewUser={setNewUser} />
          )}
        </div>

        <div className="flex flex-col gap-1.5 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pb-0 sm:pt-2">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={isSubmitting}
              className="min-h-9 w-full cursor-pointer px-4 sm:min-h-9 sm:w-auto"
              size="sm"
            >
              <ChevronLeft className="mr-1 h-4 w-4" /> Back
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
              className="min-h-9 w-full cursor-pointer border-muted-foreground/20 px-4 sm:min-h-9 sm:w-auto"
            >
              Cancel
            </Button>
          )}

          {step < totalSteps ? (
            <Button
              type="button"
              onClick={nextStep}
              disabled={!isStepValid()}
              className="min-h-9 w-full cursor-pointer bg-primary px-6 hover:bg-primary/90 sm:ml-auto sm:min-h-9 sm:w-auto"
            >
              Next Step <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={onAddUser}
              disabled={!isStepValid() || isSubmitting}
              className="min-h-9 w-full cursor-pointer bg-primary px-6 shadow-md hover:bg-primary/90 sm:ml-auto sm:min-h-9 sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Completing...
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 h-4 w-4" /> Complete Registration
                </>
              )}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
