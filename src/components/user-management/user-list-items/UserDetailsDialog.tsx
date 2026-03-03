import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { User } from "@/types/user-management";
import { Briefcase, Building2, Calendar, Check } from "lucide-react";

interface UserDetailsDialogProps {
  user: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UserDetailsDialog({
  user,
  open,
  onOpenChange,
}: UserDetailsDialogProps) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const createdAtLabel = (() => {
    if (!user.created_at) return "—";
    const normalized = user.created_at.includes(" ")
      ? user.created_at.replace(" ", "T")
      : user.created_at;
    const parsedDate = new Date(normalized);
    return Number.isNaN(parsedDate.getTime())
      ? user.created_at
      : parsedDate.toLocaleString();
  })();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="px-4 py-3 text-xl">User Details</DialogTitle>
        </DialogHeader>
        <div className="border-t px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-sm font-semibold text-white">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold text-foreground">
                {user.name}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {user.email}
              </p>
              <div className="mt-1.5 flex items-center gap-1.5">
                <Badge
                  variant="outline"
                  className="border-slate-300 bg-slate-100 text-xs text-slate-700 capitalize"
                >
                  {user.role}
                </Badge>
                <Badge className="bg-emerald-100 text-xs text-emerald-700 hover:bg-emerald-100 capitalize">
                  <span className="mr-1 text-sm leading-none">•</span>
                  {user.status}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t px-4 py-0.5">
          <div className="flex items-center justify-between border-b py-3">
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Check className="h-3.5 w-3.5" />
              <span className="text-base">Evaluations</span>
            </div>
            <span className="text-xl font-semibold">{user.evaluations}</span>
          </div>
          <div className="flex items-center justify-between border-b py-3">
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Building2 className="h-3.5 w-3.5" />
              <span className="text-base">Office</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {user.office || "—"}
            </span>
          </div>
          <div className="flex items-center justify-between border-b py-3">
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Briefcase className="h-3.5 w-3.5" />
              <span className="text-base">Position</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {user.position || "—"}
            </span>
          </div>
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              <span className="text-base">Created At</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {createdAtLabel}
            </span>
          </div>
        </div>
        <div className="border-t px-4 py-3">
          <Button
            variant="outline"
            className="cursor-pointer"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
