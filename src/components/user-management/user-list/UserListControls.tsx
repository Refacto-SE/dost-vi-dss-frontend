import { Input } from "@/components/ui/input";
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
import { ArrowUpDown, ChevronDown, Funnel, Search } from "lucide-react";

interface UserListControlsProps {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  selectedRole: "all" | "admin" | "evaluator";
  onRoleChange: (role: "all" | "admin" | "evaluator") => void;
  selectedStatus: "all" | "active" | "inactive" | "suspended";
  onStatusChange: (status: "all" | "active" | "inactive" | "suspended") => void;
  selectedSort:
    | "name-asc"
    | "name-desc"
    | "created-desc"
    | "created-asc"
    | "evaluations-desc"
    | "evaluations-asc";
  onSortChange: (
    sort:
      | "name-asc"
      | "name-desc"
      | "created-desc"
      | "created-asc"
      | "evaluations-desc"
      | "evaluations-asc"
  ) => void;
  selectedRoleLabel: string;
  selectedStatusLabel: string;
  selectedSortLabel: string;
}

export function UserListControls({
  searchQuery,
  onSearchQueryChange,
  selectedRole,
  onRoleChange,
  selectedStatus,
  onStatusChange,
  selectedSort,
  onSortChange,
  selectedRoleLabel,
  selectedStatusLabel,
  selectedSortLabel,
}: UserListControlsProps) {
  const selectedItemClass =
    "bg-blue-50 text-blue-700 font-medium focus:bg-blue-50 focus:text-blue-700";

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 pt-3">
        <div className="relative min-w-[260px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-9 pl-10"
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="h-9 cursor-pointer gap-2">
              <Funnel className="h-4 w-4" />
              Filter
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className="cursor-pointer">
                Role
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedRole === "all" ? selectedItemClass : ""
                  }`}
                  onClick={() => onRoleChange("all")}
                >
                  All Roles
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedRole === "admin" ? selectedItemClass : ""
                  }`}
                  onClick={() => onRoleChange("admin")}
                >
                  Admin
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedRole === "evaluator" ? selectedItemClass : ""
                  }`}
                  onClick={() => onRoleChange("evaluator")}
                >
                  Evaluator
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className="cursor-pointer">
                Status
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedStatus === "all" ? selectedItemClass : ""
                  }`}
                  onClick={() => onStatusChange("all")}
                >
                  All Statuses
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedStatus === "active" ? selectedItemClass : ""
                  }`}
                  onClick={() => onStatusChange("active")}
                >
                  Active
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedStatus === "inactive" ? selectedItemClass : ""
                  }`}
                  onClick={() => onStatusChange("inactive")}
                >
                  Inactive
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedStatus === "suspended" ? selectedItemClass : ""
                  }`}
                  onClick={() => onStatusChange("suspended")}
                >
                  Suspended
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="h-9 cursor-pointer gap-2">
              <ArrowUpDown className="h-4 w-4" />
              <span className="text-muted-foreground">Sort:</span>
              <span>{selectedSortLabel}</span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className="cursor-pointer">
                Name
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedSort === "name-asc" ? selectedItemClass : ""
                  }`}
                  onClick={() => onSortChange("name-asc")}
                >
                  A-Z
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedSort === "name-desc" ? selectedItemClass : ""
                  }`}
                  onClick={() => onSortChange("name-desc")}
                >
                  Z-A
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className="cursor-pointer">
                Date Created
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedSort === "created-desc" ? selectedItemClass : ""
                  }`}
                  onClick={() => onSortChange("created-desc")}
                >
                  Newest
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedSort === "created-asc" ? selectedItemClass : ""
                  }`}
                  onClick={() => onSortChange("created-asc")}
                >
                  Oldest
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className="cursor-pointer">
                Evaluations
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedSort === "evaluations-desc" ? selectedItemClass : ""
                  }`}
                  onClick={() => onSortChange("evaluations-desc")}
                >
                  Highest
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={`cursor-pointer ${
                    selectedSort === "evaluations-asc" ? selectedItemClass : ""
                  }`}
                  onClick={() => onSortChange("evaluations-asc")}
                >
                  Lowest
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <p className="pt-1 text-sm text-muted-foreground">
        Showing results for{" "}
        <span className="font-semibold text-foreground">
          {selectedRoleLabel}
        </span>{" "}
        ·{" "}
        <span className="font-semibold text-foreground">
          {selectedStatusLabel}
        </span>{" "}
        · sorted by{" "}
        <span className="font-semibold text-foreground">
          {selectedSortLabel}
        </span>
      </p>
    </>
  );
}
