import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { User } from "@/types/user-management";
import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  Mail,
  UserRound,
} from "lucide-react";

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
    if (!user.created_at) return "N/A";
    const normalized = user.created_at.includes(" ")
      ? user.created_at.replace(" ", "T")
      : user.created_at;
    const parsedDate = new Date(normalized);
    return Number.isNaN(parsedDate.getTime())
      ? "N/A"
      : parsedDate.toLocaleString();
  })();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden rounded-2xl border-0 p-3 sm:max-w-sm">
        <DialogHeader className="border-b border-slate-200 px-5 py-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <UserRound className="h-5 w-5" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold text-slate-900">
                User Details
              </DialogTitle>
              <DialogDescription className="text-md">
                Account information and permissions
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="bg-white px-2 pb-2 pt-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-start gap-3">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-white ${
                  user.role === "admin" ? "bg-red-600" : "bg-blue-700"
                }`}
              >
                {initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-2xl font-bold text-slate-900">
                  {user.name}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                  <Mail className="h-4 w-4" />
                  <span className="truncate">{user.email}</span>
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={`px-2 py-0 font-semibold capitalize ${
                      user.role === "admin"
                        ? "border-red-200 bg-red-100 text-red-700"
                        : "border-slate-300 bg-slate-200 text-slate-700"
                    }`}
                  >
                    {user.role}
                  </Badge>
                  <Badge className="bg-emerald-100 px-2 py-0 font-semibold text-emerald-700 hover:bg-emerald-100 capitalize">
                    {user.status}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
              Details
            </p>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="p-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-500">
                  <BriefcaseBusiness className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wider text-slate-600">
                    Position
                  </p>
                  <p className="text-md font-semibold leading-tight text-slate-400">
                    {user.position || "N/A"}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-500">
                  <Building2 className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wider text-slate-600">
                    Office
                  </p>
                  <p className="text-md font-semibold leading-tight text-slate-400">
                    {user.office || "N/A"}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-3">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-13 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500">
                  <Check className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wider text-slate-600">
                    Evaluations
                  </p>
                  <p className="text-md font-bold leading-tight text-slate-900">
                    {user.evaluations}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-500">
                  <CalendarDays className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wider text-slate-600">
                    Created At
                  </p>
                  <p className="text-md font-semibold leading-tight text-slate-400">
                    {createdAtLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
