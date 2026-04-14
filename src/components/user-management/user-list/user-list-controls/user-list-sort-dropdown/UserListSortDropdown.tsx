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
import { ArrowUpDown, ChevronDown } from "lucide-react";
import { UserSortOption } from "@/types/user-management/user.type";
import { cn } from "@/lib/utils";

const SELECTED_ITEM_CLASS =
  "bg-[#FCD116]/80 text-slate-900 font-medium focus:bg-[#FCD116]/80 focus:text-slate-900";

interface UserListSortDropdownProps {
  sortMenuOpen: boolean;
  onSortMenuOpenChange: (open: boolean) => void;
  sortNameOpen: boolean;
  onSortNameOpenChange: (open: boolean) => void;
  sortDateOpen: boolean;
  onSortDateOpenChange: (open: boolean) => void;
  sortEvalOpen: boolean;
  onSortEvalOpenChange: (open: boolean) => void;
  selectedSort: UserSortOption;
  onSortChange: (sort: UserSortOption) => void;
  selectedSortLabel: string;
  sortContentZ: string;
  sortSubZ: string;
}

export function UserListSortDropdown({
  sortMenuOpen,
  onSortMenuOpenChange,
  sortNameOpen,
  onSortNameOpenChange,
  sortDateOpen,
  onSortDateOpenChange,
  sortEvalOpen,
  onSortEvalOpenChange,
  selectedSort,
  onSortChange,
  selectedSortLabel,
  sortContentZ,
  sortSubZ,
}: UserListSortDropdownProps) {
  return (
    <DropdownMenu
      open={sortMenuOpen}
      onOpenChange={(open) => {
        onSortMenuOpenChange(open);
        if (!open) {
          onSortNameOpenChange(false);
          onSortDateOpenChange(false);
          onSortEvalOpenChange(false);
        }
      }}
    >
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-10 min-h-10 w-full max-w-full min-w-0 cursor-pointer justify-between gap-2 sm:h-9 sm:min-h-9 sm:w-auto sm:justify-center"
          data-tour="sort-users"
          title={selectedSortLabel}
        >
          <ArrowUpDown className="h-4 w-4 shrink-0" />
          <span className="shrink-0 text-muted-foreground">Sort:</span>
          <span className="min-w-0 flex-1 truncate text-left sm:flex-initial">
            {selectedSortLabel}
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={8}
        className={cn("w-56 overflow-visible", sortContentZ)}
      >
        <DropdownMenuSub
          open={sortNameOpen}
          onOpenChange={onSortNameOpenChange}
        >
          <DropdownMenuSubTrigger className="cursor-pointer">
            Name
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent
            sideOffset={8}
            className={cn("overflow-visible", sortSubZ)}
          >
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedSort === "name-asc" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onSortChange("name-asc")}
            >
              A-Z
            </DropdownMenuItem>
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedSort === "name-desc" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onSortChange("name-desc")}
            >
              Z-A
            </DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSub
          open={sortDateOpen}
          onOpenChange={onSortDateOpenChange}
        >
          <DropdownMenuSubTrigger className="cursor-pointer">
            Date Created
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent
            sideOffset={8}
            className={cn("overflow-visible", sortSubZ)}
          >
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedSort === "created-desc" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onSortChange("created-desc")}
            >
              Newest
            </DropdownMenuItem>
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedSort === "created-asc" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onSortChange("created-asc")}
            >
              Oldest
            </DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSub
          open={sortEvalOpen}
          onOpenChange={onSortEvalOpenChange}
        >
          <DropdownMenuSubTrigger className="cursor-pointer">
            Evaluations
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent
            sideOffset={8}
            className={cn("overflow-visible", sortSubZ)}
          >
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedSort === "evaluations-desc" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onSortChange("evaluations-desc")}
            >
              Highest
            </DropdownMenuItem>
            <DropdownMenuItem
              className={cn(
                "cursor-pointer",
                selectedSort === "evaluations-asc" && SELECTED_ITEM_CLASS
              )}
              onClick={() => onSortChange("evaluations-asc")}
            >
              Lowest
            </DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
