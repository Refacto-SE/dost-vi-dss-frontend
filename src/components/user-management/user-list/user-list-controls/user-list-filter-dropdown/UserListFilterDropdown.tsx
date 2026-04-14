"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Funnel } from "lucide-react";
import {
  UserRoleFilter,
  UserStatusFilter,
} from "@/types/user-management/user.type";
import { cn } from "@/lib/utils";

const SELECTED_ITEM_CLASS =
  "bg-[#FCD116]/80 text-slate-900 font-medium focus:bg-[#FCD116]/80 focus:text-slate-900";

interface UserListFilterDropdownProps {
  filterMenuOpen: boolean;
  onFilterMenuOpenChange: (open: boolean) => void;
  filterRoleOpen: boolean;
  onFilterRoleOpenChange: (open: boolean) => void;
  filterStatusOpen: boolean;
  onFilterStatusOpenChange: (open: boolean) => void;
  selectedRole: UserRoleFilter;
  onRoleChange: (role: UserRoleFilter) => void;
  selectedStatus: UserStatusFilter;
  onStatusChange: (status: UserStatusFilter) => void;
  filterContentZ: string;
  filterSubZ: string;
}

export function UserListFilterDropdown({
  filterMenuOpen,
  onFilterMenuOpenChange,
  filterRoleOpen,
  onFilterRoleOpenChange,
  filterStatusOpen,
  onFilterStatusOpenChange,
  selectedRole,
  onRoleChange,
  selectedStatus,
  onStatusChange,
  filterContentZ,
  filterSubZ,
}: UserListFilterDropdownProps) {
  return (
    <DropdownMenu
      open={filterMenuOpen}
      onOpenChange={(open) => {
        onFilterMenuOpenChange(open);
        if (!open) {
          onFilterRoleOpenChange(false);
          onFilterStatusOpenChange(false);
        }
      }}
    >
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-10 min-h-10 w-full cursor-pointer gap-2 sm:h-9 sm:min-h-9 sm:w-auto"
          data-tour="filter-users"
        >
          <Funnel className="h-4 w-4" />
          Filter
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={8}
        className={cn("w-56 overflow-visible", filterContentZ)}
      >
        <DropdownMenuSub
          open={filterRoleOpen}
          onOpenChange={onFilterRoleOpenChange}
        >
          <DropdownMenuSubTrigger className="cursor-pointer">
            Role
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent
            sideOffset={8}
            className={cn("overflow-visible", filterSubZ)}
          >
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedRole === "all" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onRoleChange("all")}
            >
              All Roles
            </DropdownMenuItem>
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedRole === "admin" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onRoleChange("admin")}
            >
              Admin
            </DropdownMenuItem>
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedRole === "evaluator" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onRoleChange("evaluator")}
            >
              Evaluator
            </DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSub
          open={filterStatusOpen}
          onOpenChange={onFilterStatusOpenChange}
        >
          <DropdownMenuSubTrigger className="cursor-pointer">
            Status
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent
            sideOffset={8}
            className={cn("overflow-visible", filterSubZ)}
          >
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedStatus === "all" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onStatusChange("all")}
            >
              All Statuses
            </DropdownMenuItem>
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedStatus === "active" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onStatusChange("active")}
            >
              Active
            </DropdownMenuItem>
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedStatus === "deactivated" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onStatusChange("deactivated")}
            >
              Deactivated
            </DropdownMenuItem>
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedStatus === "pending-verification" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onStatusChange("pending-verification")}
            >
              Pending verification
            </DropdownMenuItem>
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedStatus === "unverified" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onStatusChange("unverified")}
            >
              Expired verification
            </DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
