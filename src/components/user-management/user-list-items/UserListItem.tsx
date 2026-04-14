import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  CheckCircle,
  XCircle,
  Mail,
  Shield,
  Clock3,
  MoreVertical,
  Trash2,
  UserX,
  UserCheck,
  RefreshCw,
} from "lucide-react";
import type { User } from "@/types/user-management";
import { useRef, useState } from "react";
import { useTourSyncedUserActionsMenu } from "@/hooks/user-management/useTourSyncedUserActionsMenu";
import { useAuth } from "@/contexts/auth.context";
import { UserDetailsDialog } from "@/components/user-management/user-list-items/user-details-dialog/UserDetailsDialog";
import { DeleteUserDialog } from "@/components/user-management/user-list-items/delete-user-dialog/DeleteUserDialog";
import { ToggleStatusDialog } from "@/components/user-management/user-list-items/toggle-status-dialog/ToggleStatusDialog";

interface UserListItemProps {
  user: User;
  onResendTempPassword: (userId: string) => void;
  onToggleStatus: (userId: string) => void;
  onDelete: (userId: string) => void;
  isLoading?: boolean;
}

export function UserListItem({
  user,
  onResendTempPassword,
  onToggleStatus,
  onDelete,
  isLoading = false,
}: UserListItemProps) {
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [confirmStatusOpen, setConfirmStatusOpen] = useState(false);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const userActionsTriggerRef = useRef<HTMLButtonElement>(null);
  const {
    open: userActionsMenuOpen,
    onOpenChange: onUserActionsMenuOpenChange,
    contentClassName: userActionsMenuContentClassName,
  } = useTourSyncedUserActionsMenu(userActionsTriggerRef);
  const { user: loggedInUser } = useAuth();
  const isCurrentUser = loggedInUser?.id === user.id;
  const canToggleActivation =
    user.status === "active" || user.status === "deactivated";

  return (
    <>
      <UserDetailsDialog
        user={user}
        open={viewDetailsOpen}
        onOpenChange={setViewDetailsOpen}
      />

      <DeleteUserDialog
        user={user}
        open={confirmDeleteOpen}
        onOpenChange={setConfirmDeleteOpen}
        onDelete={onDelete}
        isLoading={isLoading}
      />

      {/* Status Toggle Confirmation Dialog */}
      <ToggleStatusDialog
        user={user}
        open={confirmStatusOpen}
        onOpenChange={setConfirmStatusOpen}
        onToggleStatus={onToggleStatus}
        isLoading={isLoading}
        isCurrentUser={isCurrentUser}
      />
      <div
        {...(!isLoading ? { "data-tour": "user-card" as const } : {})}
        className={`flex items-center justify-between rounded-lg border border-slate-200/80 bg-white/75 p-4 transition-all duration-200 ${
          isLoading
            ? ""
            : "cursor-pointer hover:bg-slate-50 hover:shadow-md hover:shadow-slate-200/60"
        }`}
        onClick={() => {
          if (!isLoading) {
            setViewDetailsOpen(true);
          }
        }}
        onKeyDown={(event) => {
          if (isLoading) return;
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setViewDetailsOpen(true);
          }
        }}
        role={isLoading ? undefined : "button"}
        tabIndex={isLoading ? -1 : 0}
      >
        {isLoading ? (
          <>
            <div className="flex items-center gap-4 flex-1">
              <Skeleton className="w-10 h-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-48" />
              </div>
            </div>
            <div className="flex items-center gap-2 ml-4">
              <Skeleton className="h-9 w-9 rounded" />
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-4 flex-1">
              <div
                className={`w-10 h-10 rounded-full ${user.role === "admin" ? "bg-red-600" : "bg-blue-700"} text-white flex items-center justify-center`}
              >
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium">{user.name}</p>
                  {user.role === "admin" && (
                    <Badge
                      variant="secondary"
                      className="bg-red-600 text-white hover:bg-red-600"
                    >
                      <Shield className="w-3 h-3 mr-1" /> Admin
                    </Badge>
                  )}
                  {isCurrentUser && (
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                      • You
                    </Badge>
                  )}
                  {user.status === "pending-verification" && (
                    <Badge
                      variant="outline"
                      className="border-amber-200 text-amber-700 bg-amber-50"
                    >
                      <Clock3 className="w-3 h-3 mr-1" />
                      pending verification
                    </Badge>
                  )}
                  {user.status === "unverified" && (
                    <Badge
                      variant="outline"
                      className="border-stone-200 bg-stone-100 text-stone-700 hover:bg-stone-100"
                    >
                      – expired verification
                    </Badge>
                  )}
                  {(user.status === "active" ||
                    user.status === "deactivated") && (
                    <Badge
                      variant="outline"
                      className={
                        user.status === "active"
                          ? "border-green-200 text-green-700 bg-green-50"
                          : "border-red-200 text-red-700 bg-red-50"
                      }
                    >
                      {user.status === "active" ? (
                        <CheckCircle className="w-3 h-3 mr-1" />
                      ) : (
                        <XCircle className="w-3 h-3 mr-1" />
                      )}
                      {user.status}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    {user.email}
                  </p>
                  <span className="text-muted-foreground">•</span>
                  <p className="text-sm text-muted-foreground">
                    {user.evaluations}{" "}
                    {user.evaluations === 1 ? "evaluation" : "evaluations"}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 ml-4 shrink-0">
              {!isCurrentUser && (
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
                          setConfirmStatusOpen(true);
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
                        setConfirmDeleteOpen(true);
                      }}
                      className="cursor-pointer text-red-600 focus:bg-[#FCD116]/80 focus:text-red-700 flex items-center gap-2"
                      disabled={isLoading}
                    >
                      <Trash2 className="w-4 h-4" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}
