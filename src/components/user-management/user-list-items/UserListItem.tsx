import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  XCircle,
  Mail,
  Shield,
  Trash2,
  Clock3,
} from "lucide-react";
import type { User } from "@/types/user-management";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface UserListItemProps {
  user: User;
  isPendingVerification?: boolean;
  onToggleStatus: (userId: string) => void;
  onDelete: (userId: string) => void;
}

export function UserListItem({
  user,
  isPendingVerification = false,
  onToggleStatus,
  onDelete,
}: UserListItemProps) {
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [confirmStatusOpen, setConfirmStatusOpen] = useState(false);
  const isDeactivating = user.status === "active";
  return (
    <>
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
              className="bg-[#CE1126] text-white flex-1"
              onClick={() => {
                setConfirmDeleteOpen(false);
                onDelete(user.id);
              }}
            >
              Delete
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setConfirmDeleteOpen(false)}
            >
              Cancel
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
          <div className="py-2">
            <p className="mb-3">
              Are you sure you want to{" "}
              <span className="font-semibold">
                {isDeactivating ? "deactivate" : "activate"}
              </span>{" "}
              <span className="font-semibold">{user.name}</span>?
            </p>
            {isDeactivating && (
              <p className="text-sm text-muted-foreground">
                This user will be unable to access the system.
              </p>
            )}
          </div>
          <div className="flex gap-2 mt-4">
            <Button
              className={`flex-1 ${
                isDeactivating
                  ? "bg-[#CE1126] hover:bg-[#CE1126]/90"
                  : "bg-[#0033A0] hover:bg-[#0033A0]/90"
              } text-white`}
              onClick={() => {
                setConfirmStatusOpen(false);
                onToggleStatus(user.id);
              }}
            >
              {isDeactivating ? "Deactivate" : "Activate"}
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setConfirmStatusOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-[#F5F6FA] transition-colors">
        <div className="flex items-center gap-4 flex-1">
          <div
            className={`w-10 h-10 rounded-full ${user.role === "admin" ? "bg-[#CE1126]" : "bg-[#0033A0]"} text-white flex items-center justify-center`}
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
                  className="bg-[#CE1126] text-white hover:bg-[#CE1126]"
                >
                  <Shield className="w-3 h-3 mr-1" /> Admin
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
            <div className="flex items-center gap-4 mt-1">
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <Mail className="w-3 h-3" />
                {user.email}
              </p>
              {user.evaluations > 0 && (
                <>
                  <span className="text-muted-foreground">•</span>
                  <p className="text-sm text-muted-foreground">
                    {user.evaluations} evaluations
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 ml-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setConfirmStatusOpen(true)}
          >
            {user.status === "active" ? "Deactivate" : "Activate"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-[#CE1126] hover:text-[#CE1126] hover:bg-red-50"
            onClick={() => setConfirmDeleteOpen(true)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </>
  );
}
