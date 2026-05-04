import { useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreVertical,
  Trash2,
  UserX,
  UserCheck,
  RefreshCw,
  KeyRound,
} from "lucide-react";
import type { User } from "@/types/user-management";
import { useTourSyncedUserActionsMenu } from "@/hooks/user-management/useTourSyncedUserActionsMenu";

interface UserActionMenuProps {
  user: User;
  isLoading: boolean;
  onResendTempPassword: (userId: string) => void;
  onSetConfirmResetPasswordOpen: (open: boolean) => void;
  onSetConfirmStatusOpen: (open: boolean) => void;
  onSetConfirmDeleteOpen: (open: boolean) => void;
}

export function UserActionMenu({
  user,
  isLoading,
  onResendTempPassword,
  onSetConfirmResetPasswordOpen,
  onSetConfirmStatusOpen,
  onSetConfirmDeleteOpen,
}: UserActionMenuProps) {
  const userActionsTriggerRef = useRef<HTMLButtonElement>(null);
  const {
    open: userActionsMenuOpen,
    onOpenChange: onUserActionsMenuOpenChange,
    contentClassName: userActionsMenuContentClassName,
  } = useTourSyncedUserActionsMenu(userActionsTriggerRef);

  const canToggleActivation =
    user.status === "active" || user.status === "deactivated";

  return (
    <DropdownMenu
      open={userActionsMenuOpen}
      onOpenChange={onUserActionsMenuOpenChange}
    >
      <DropdownMenuTrigger asChild>
        <Button
          ref={userActionsTriggerRef}
          variant="ghost"
          size="icon"
          className="cursor-pointer hover:bg-slate-100"
          disabled={isLoading}
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
          data-tour="user-actions"
        >
          <MoreVertical className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={6}
        className={userActionsMenuContentClassName}
      >
        {user.status === "unverified" && (
          <DropdownMenuItem
            className="cursor-pointer flex items-center gap-2"
            onClick={(e) => {
              e.stopPropagation();
              onResendTempPassword(user.id);
            }}
            disabled={isLoading}
          >
            <RefreshCw className="w-4 h-4" />
            Resend Verification
          </DropdownMenuItem>
        )}
        {canToggleActivation && (
          <DropdownMenuItem
            className="cursor-pointer flex items-center gap-2"
            onClick={(e) => {
              e.stopPropagation();
              onSetConfirmResetPasswordOpen(true);
            }}
            disabled={isLoading}
          >
            <KeyRound className="w-4 h-4" /> Reset Password
          </DropdownMenuItem>
        )}
        {canToggleActivation && (
          <DropdownMenuItem
            className="cursor-pointer flex items-center gap-2"
            onClick={(e) => {
              e.stopPropagation();
              onSetConfirmStatusOpen(true);
            }}
            disabled={isLoading}
          >
            {user.status === "active" ? (
              <>
                <UserX className="w-4 h-4" /> Deactivate
              </>
            ) : (
              <>
                <UserCheck className="w-4 h-4" /> Activate
              </>
            )}
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          onClick={(e) => {
            e.stopPropagation();
            onSetConfirmDeleteOpen(true);
          }}
          className="flex cursor-pointer items-center gap-2 text-red-600 focus:bg-accent/80 focus:text-red-700"
          disabled={isLoading}
        >
          <Trash2 className="w-4 h-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
