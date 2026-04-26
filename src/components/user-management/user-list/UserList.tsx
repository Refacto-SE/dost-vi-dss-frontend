import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { SearchX, Users } from "lucide-react";
import { UserListItem } from "@/components/user-management/user-list-items";
import type {
  User,
  PaginationMeta,
  UserRoleFilter,
  UserStatusFilter,
  UserSortOption,
} from "@/types/user-management";
import { STATUS_FILTER_LABELS } from "@/constant/user-management/userManagementConstants";
import { generatePaginationItems } from "@/utils/user-management";
import { UserListControls } from "@/components/user-management/user-list/user-list-controls";

interface UserListProps {
  users: User[];
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onToggleStatus: (userId: string) => void;
  onDelete: (userId: string) => void;
  onResendTempPassword: (userId: string) => void;
  onAdminResetPassword: (userId: string) => void;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  pagination?: PaginationMeta;
  isLoading?: boolean;
  loadingUserIds?: Set<string>;
  selectedRole: UserRoleFilter;
  onRoleChange: (role: UserRoleFilter) => void;
  selectedStatus: UserStatusFilter;
  onStatusChange: (status: UserStatusFilter) => void;
  selectedSort: UserSortOption;
  onSortChange: (sort: UserSortOption) => void;
  onResendTempPassword: (userId: string) => void;
}

export function UserList({
  users,
  searchQuery,
  onSearchQueryChange,
  onToggleStatus,
  onDelete,
  currentPage = 1,
  onPageChange,
  pagination,
  isLoading = false,
  loadingUserIds = new Set(),
  selectedRole,
  onRoleChange,
  selectedStatus,
  onStatusChange,
  selectedSort,
  onSortChange,
  onResendTempPassword,
  onAdminResetPassword,
}: UserListProps) {
  const pageCount = pagination?.pageCount || 1;
  const selectedSortLabel =
    selectedSort === "name-asc"
      ? "Name (A-Z)"
      : selectedSort === "name-desc"
        ? "Name (Z-A)"
        : selectedSort === "created-desc"
          ? "Date Created (Newest)"
          : selectedSort === "created-asc"
            ? "Date Created (Oldest)"
            : selectedSort === "evaluations-desc"
              ? "Evaluations (Highest)"
              : "Evaluations (Lowest)";
  const selectedRoleLabel =
    selectedRole === "all"
      ? "All Roles"
      : selectedRole === "admin"
        ? "Admin"
        : "Evaluator";
  const selectedStatusLabel = STATUS_FILTER_LABELS[selectedStatus];
  const hasSearchTerm = searchQuery.trim().length > 0;

  return (
    <Card className="border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg tracking-tight">
              <Users className="w-5 h-5 text-primary" /> All Users
            </CardTitle>
            <CardDescription>
              Manage user accounts and permissions
            </CardDescription>
          </div>
        </div>
        <UserListControls
          searchQuery={searchQuery}
          onSearchQueryChange={onSearchQueryChange}
          selectedRole={selectedRole}
          onRoleChange={onRoleChange}
          selectedStatus={selectedStatus}
          onStatusChange={onStatusChange}
          selectedSort={selectedSort}
          onSortChange={onSortChange}
          selectedRoleLabel={selectedRoleLabel}
          selectedStatusLabel={selectedStatusLabel}
          selectedSortLabel={selectedSortLabel}
        />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            {isLoading ? (
              // Skeleton loaders for list items
              [1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex flex-1 items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-5 w-14 rounded-full" />
                        <Skeleton className="h-5 w-16 rounded-full" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Skeleton className="h-3 w-44" />
                        <Skeleton className="h-3 w-1 rounded-full" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 flex items-center gap-2">
                    <Skeleton className="h-9 w-24 rounded-md" />
                    <Skeleton className="h-9 w-9 rounded-md" />
                  </div>
                </div>
              ))
            ) : users.length === 0 && !hasSearchTerm ? (
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-6 py-10 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <p className="text-lg font-semibold tracking-tight text-slate-900">
                  No users yet
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Add the first account to start managing access.
                </p>
              </div>
            ) : users.length === 0 ? (
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-6 py-10 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
                  <SearchX className="h-7 w-7 text-primary" />
                </div>
                <p className="text-lg font-semibold tracking-tight text-slate-900">
                  No users match your search
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Try a different name or email.
                </p>
                <button
                  type="button"
                  onClick={() => onSearchQueryChange("")}
                  className="mt-5 inline-flex items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-primary shadow-sm transition-colors hover:bg-primary/5"
                >
                  Clear search
                </button>
              </div>
            ) : (
              users.map((user) => (
                <UserListItem
                  key={user.id}
                  user={user}
                  onResendTempPassword={onResendTempPassword}
                  onAdminResetPassword={onAdminResetPassword}
                  onToggleStatus={onToggleStatus}
                  onDelete={onDelete}
                  isLoading={loadingUserIds.has(user.id)}
                />
              ))
            )}
          </div>

          {/* Pagination */}
          {pageCount > 1 && onPageChange && (
            <div className="flex justify-center pt-4">
              <Pagination>
                <PaginationContent className="flex-wrap justify-center gap-y-2">
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (currentPage > 1) {
                          onPageChange(currentPage - 1);
                        }
                      }}
                      className={
                        currentPage === 1
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>

                  {generatePaginationItems(currentPage, pageCount).map(
                    (item, index) =>
                      item === "ellipsis" ? (
                        <PaginationItem key={`ellipsis-${index}`}>
                          <PaginationEllipsis />
                        </PaginationItem>
                      ) : (
                        <PaginationItem key={item}>
                          <PaginationLink
                            href="#"
                            isActive={item === currentPage}
                            className="cursor-pointer"
                            onClick={(e) => {
                              e.preventDefault();
                              onPageChange(item);
                            }}
                          >
                            {item}
                          </PaginationLink>
                        </PaginationItem>
                      )
                  )}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (currentPage < pageCount) {
                          onPageChange(currentPage + 1);
                        }
                      }}
                      className={
                        currentPage === pageCount
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
