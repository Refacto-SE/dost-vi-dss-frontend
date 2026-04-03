import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import type { User } from "@/types/user-management";

interface ToggleStatusDialogProps {
  user: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onToggleStatus: (userId: string) => void;
  isLoading?: boolean;
  isCurrentUser?: boolean;
}

export function ToggleStatusDialog({
  user,
  open,
  onOpenChange,
  onToggleStatus,
  isLoading = false,
  isCurrentUser = false,
}: ToggleStatusDialogProps) {
  const canToggle = user.status === "active" || user.status === "deactivated";
  const isDeactivating = user.status === "active";

  if (!canToggle) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Change status</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Activate and deactivate are only available for accounts that are
            already active or deactivated.
          </p>
          <Button
            className="w-full cursor-pointer"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isDeactivating ? "Deactivate User" : "Activate User"}
          </DialogTitle>
        </DialogHeader>
        <div className="pb-1 pt-2">
          <p className="mb-2">
            Are you sure you want to{" "}
            <span className="font-semibold">
              {isDeactivating ? "deactivate" : "activate"}
            </span>{" "}
            <span className="font-semibold">{user.name}</span>?
          </p>
          {isDeactivating && (
            <p className="-mt-2 text-sm text-muted-foreground">
              This user will be unable to access the system.
            </p>
          )}
        </div>
        <div className="mt-2 flex gap-2">
          <Button
            variant="outline"
            className="flex-1 cursor-pointer"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            className={`flex-1 cursor-pointer ${
              isDeactivating
                ? "bg-red-600 text-white hover:bg-red-700"
                : "bg-green-600 text-white hover:bg-green-700"
            }`}
            onClick={() => {
              onOpenChange(false);
              onToggleStatus(user.id);
            }}
            disabled={isLoading || isCurrentUser}
          >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isDeactivating ? "Deactivate" : "Activate"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
