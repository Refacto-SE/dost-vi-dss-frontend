import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Loader2, KeyRound } from "lucide-react";
import type { User } from "@/types/user-management";

interface ResetPasswordDialogProps {
  user: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onResetPassword: (userId: string) => void;
  isLoading?: boolean;
}

export function ResetPasswordDialog({
  user,
  open,
  onOpenChange,
  onResetPassword,
  isLoading = false,
}: ResetPasswordDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-primary" />
            Reset Password
          </DialogTitle>
          <DialogDescription>
            This will send a new temporary password to{" "}
            <span className="font-medium text-foreground">{user.email}</span>{" "}
            and immediately log them out of all active sessions. They must log
            in with the temporary password and change it within 3 days.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4 flex gap-2">
          <Button
            variant="outline"
            className="flex-1 cursor-pointer"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            className="flex-1 cursor-pointer"
            onClick={() => {
              onOpenChange(false);
              onResetPassword(user.id);
            }}
            disabled={isLoading}
          >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Send Reset Email
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
