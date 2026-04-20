"use client";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  UserRoleFilter,
  UserStatusFilter,
  UserSortOption,
} from "@/types/user-management/user.type";
import {
  TOUR_USER_LIST_DROPDOWN,
  type TourUserListDropdownDetail,
  type TourUserListDropdownMode,
} from "@/constant/user-management/productTour.constants";
import { UserListFilterDropdown } from "./user-list-filter-dropdown";
import { UserListSortDropdown } from "./user-list-sort-dropdown";

interface UserListControlsProps {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  selectedRole: UserRoleFilter;
  onRoleChange: (role: UserRoleFilter) => void;
  selectedStatus: UserStatusFilter;
  onStatusChange: (status: UserStatusFilter) => void;
  selectedSort: UserSortOption;
  onSortChange: (sort: UserSortOption) => void;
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
  const [tourListAssist, setTourListAssist] =
    useState<TourUserListDropdownMode>("closed");
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [filterRoleOpen, setFilterRoleOpen] = useState(false);
  const [filterStatusOpen, setFilterStatusOpen] = useState(false);
  const [sortNameOpen, setSortNameOpen] = useState(false);
  const [sortDateOpen, setSortDateOpen] = useState(false);
  const [sortEvalOpen, setSortEvalOpen] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<TourUserListDropdownDetail>).detail;
      if (!detail) return;
      const { mode } = detail;

      const bumpTourLayout = () => {
        window.requestAnimationFrame(() => {
          window.dispatchEvent(new Event("resize"));
        });
      };

      if (mode === "filter") {
        setTourListAssist("filter");
        setSortMenuOpen(false);
        setSortNameOpen(false);
        setSortDateOpen(false);
        setSortEvalOpen(false);
        setFilterMenuOpen(true);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            setFilterRoleOpen(true);
            setFilterStatusOpen(true);
            bumpTourLayout();
          });
        });
        return;
      }

      if (mode === "sort") {
        setTourListAssist("sort");
        setFilterMenuOpen(false);
        setFilterRoleOpen(false);
        setFilterStatusOpen(false);
        setSortMenuOpen(true);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            setSortNameOpen(true);
            setSortDateOpen(true);
            setSortEvalOpen(true);
            bumpTourLayout();
          });
        });
        return;
      }

      setTourListAssist("closed");
      setFilterMenuOpen(false);
      setSortMenuOpen(false);
      setFilterRoleOpen(false);
      setFilterStatusOpen(false);
      setSortNameOpen(false);
      setSortDateOpen(false);
      setSortEvalOpen(false);
    };

    window.addEventListener(TOUR_USER_LIST_DROPDOWN, handler);
    return () => window.removeEventListener(TOUR_USER_LIST_DROPDOWN, handler);
  }, []);

  const filterContentZ = tourListAssist === "filter" ? "z-[118]" : "";
  const filterSubZ = tourListAssist === "filter" ? "z-[119]" : "";
  const sortContentZ = tourListAssist === "sort" ? "z-[118]" : "";
  const sortSubZ = tourListAssist === "sort" ? "z-[119]" : "";

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 pt-3">
        <div
          className="relative w-full min-w-0 flex-1 basis-full sm:basis-auto sm:min-w-[260px]"
          data-tour="search-bar"
        >
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-9 border-slate-200/90 bg-white pl-10 shadow-xs"
          />
        </div>
        <UserListFilterDropdown
          filterMenuOpen={filterMenuOpen}
          onFilterMenuOpenChange={setFilterMenuOpen}
          filterRoleOpen={filterRoleOpen}
          onFilterRoleOpenChange={setFilterRoleOpen}
          filterStatusOpen={filterStatusOpen}
          onFilterStatusOpenChange={setFilterStatusOpen}
          selectedRole={selectedRole}
          onRoleChange={onRoleChange}
          selectedStatus={selectedStatus}
          onStatusChange={onStatusChange}
          filterContentZ={filterContentZ}
          filterSubZ={filterSubZ}
        />
        <UserListSortDropdown
          sortMenuOpen={sortMenuOpen}
          onSortMenuOpenChange={setSortMenuOpen}
          sortNameOpen={sortNameOpen}
          onSortNameOpenChange={setSortNameOpen}
          sortDateOpen={sortDateOpen}
          onSortDateOpenChange={setSortDateOpen}
          sortEvalOpen={sortEvalOpen}
          onSortEvalOpenChange={setSortEvalOpen}
          selectedSort={selectedSort}
          onSortChange={onSortChange}
          selectedSortLabel={selectedSortLabel}
          sortContentZ={sortContentZ}
          sortSubZ={sortSubZ}
        />
      </div>
      <p className="wrap-break-word pt-1 text-sm text-muted-foreground">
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
