"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { StatusUpdateDialogState } from "@/types/project-database/project.type";
import { formatStatusLabel } from "@/utils/project-database/projectDatabaseHelper";

interface RepaymentRateStatusDialogProps {
  open: boolean;
  dialog: StatusUpdateDialogState | null;
  repaymentRateInput: string;
  onRepaymentRateChange: (value: string) => void;
  isRepaymentRateValid: boolean;
  modalError: string | null;
  isUpdatePending: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function RepaymentRateStatusDialog({
  open,
  dialog,
  repaymentRateInput,
  onRepaymentRateChange,
  isRepaymentRateValid,
  modalError,
  isUpdatePending,
  onClose,
  onConfirm,
}: RepaymentRateStatusDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={(next) => !next && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Mark as {formatStatusLabel(dialog?.newStatus ?? "INPROGRESS")}
          </AlertDialogTitle>
          <AlertDialogDescription>
            Please enter the repayment rate for this project to finalize the
            status update.
            {dialog?.projectTitle ? (
              <>
                {" "}
                Project: <strong>&quot;{dialog.projectTitle}&quot;</strong>.
              </>
            ) : null}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-2">
          <label
            htmlFor="repayment-rate"
            className="text-sm font-medium text-foreground"
          >
            Repayment Rate(%)
          </label>
          <Input
            id="repayment-rate"
            type="number"
            min={0}
            max={100}
            value={repaymentRateInput}
            onChange={(e) => onRepaymentRateChange(e.target.value)}
            placeholder="0 - 100"
          />
          <p className="text-xs text-muted-foreground">
            Enter a repayment rate between 0 and 100
          </p>
          {repaymentRateInput.trim() !== "" && !isRepaymentRateValid ? (
            <p className="text-sm text-destructive">
              Repayment rate must be a number between 0 and 100.
            </p>
          ) : null}
          {modalError ? (
            <p className="text-sm text-destructive">{modalError}</p>
          ) : null}
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isUpdatePending}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              void onConfirm();
            }}
            className={cn("bg-primary text-white hover:bg-blue-300")}
            disabled={!isRepaymentRateValid || isUpdatePending}
          >
            {isUpdatePending ? "Saving..." : "Confirm"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
