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
  Loader2,
  MoreVertical,
} from "lucide-react";
import type { User } from "@/types/user-management";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/contexts/auth.context";
import { UserDetailsDialog } from "./UserDetailsDialog";

interface UserListItemProps {
  user: User;
  isPendingVerification?: boolean;
  onToggleStatus: (userId: string) => void;
  onDelete: (userId: string) => void;
  isLoading?: boolean;
}

export function UserListItem({
  user,
  isPendingVerification = false,
  onToggleStatus,
  onDelete,
  isLoading = false,
}: UserListItemProps) {
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [confirmStatusOpen, setConfirmStatusOpen] = useState(false);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const { user: loggedInUser } = useAuth();
  const isDeactivating = user.status === "active";
  const isCurrentUser = loggedInUser?.id === user.id;
  return (
    <>
      <UserDetailsDialog
        user={user}
        open={viewDetailsOpen}
        onOpenChange={setViewDetailsOpen}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={confirmDeleteOpen} onOpenChange={setConfirmDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
          </DialogHeader>
          <div className="py-2">
            Are you sure you want to delete{" "}
            <span className="font-semibold">{user.name}</span>?
          </div>
          <div className="flex gap-2 mt-4">
            <Button
              variant="outline"
              className="flex-1 cursor-pointer"
              onClick={() => setConfirmDeleteOpen(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 cursor-pointer bg-red-600 text-white hover:bg-red-700"
              onClick={() => {
                setConfirmDeleteOpen(false);
                onDelete(user.id);
              }}
              disabled={isLoading}
            >
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Status Toggle Confirmation Dialog */}
      <Dialog open={confirmStatusOpen} onOpenChange={setConfirmStatusOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {isDeactivating ? "Deactivate User" : "Activate User"}
            </DialogTitle>
          </DialogHeader>
          <div className="pt-2 pb-1">
            <p className="mb-2">
              Are you sure you want to{" "}
              <span className="font-semibold">
                {isDeactivating ? "deactivate" : "activate"}
              </span>{" "}
              <span className="font-semibold">{user.name}</span>?
            </p>
            {isDeactivating && (
              <p className="text-sm text-muted-foreground -mt-2">
                This user will be unable to access the system.
              </p>
            )}
          </div>
          <div className="flex gap-2 mt-2">
            <Button
              variant="outline"
              className="flex-1 cursor-pointer"
              onClick={() => setConfirmStatusOpen(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              className={`flex-1 cursor-pointer ${
                isDeactivating
                  ? "bg-red-600 hover:bg-red-700 text-white"
                  : "bg-green-600 hover:bg-green-700 text-white"
              }`}
              onClick={() => {
                setConfirmStatusOpen(false);
                onToggleStatus(user.id);
              }}
              disabled={isLoading || isCurrentUser}
            >
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {isDeactivating ? "Deactivate" : "Activate"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <div
        className={`flex items-center justify-between p-4 border rounded-lg transition-colors ${
          isLoading
            ? ""
            : "cursor-pointer hover:bg-slate-100 hover:shadow-md hover:shadow-slate-200/60"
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
                  {!isPendingVerification && (
                    <Badge
                      variant="outline"
                      className={
                        user.status === "active"
                          ? "border-green-200 text-green-700 bg-green-50"
                          : user.status === "suspended"
                            ? "border-red-200 text-red-700 bg-red-50"
                            : "border-gray-200 text-gray-700 bg-gray-50"
                      }
                    >
                      {user.status === "active" ? (
                        <CheckCircle className="w-3 h-3 mr-1" />
                      ) : user.status === "suspended" ? (
                        <XCircle className="w-3 h-3 mr-1" />
                      ) : (
                        <XCircle className="w-3 h-3 mr-1" />
                      )}
                      {user.status}
                    </Badge>
                  )}
                  {isPendingVerification && (
                    <Badge
                      variant="outline"
                      className="border-amber-200 text-amber-700 bg-amber-50"
                    >
                      <Clock3 className="w-3 h-3 mr-1" />
                      Pending Verification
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
            <div className="flex items-center gap-2 ml-4">
              {/* Only show status/delete buttons if not current user */}
              {!isCurrentUser && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="cursor-pointer"
                      disabled={isLoading}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" sideOffset={6}>
                    <DropdownMenuItem
                      className="cursor-pointer"
                      onClick={() => setConfirmStatusOpen(true)}
                      disabled={isLoading}
                    >
                      {user.status === "active" ? "Deactivate" : "Activate"}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setConfirmDeleteOpen(true)}
                      className="cursor-pointer text-red-600 focus:text-red-700"
                      disabled={isLoading}
                    >
                      Delete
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
