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
import { Users } from "lucide-react";
import { UserListItem } from "@/components/user-management/user-list-items";
import type { User, PaginationMeta } from "@/types/user-management";
import { generatePaginationItems } from "@/utils/user-management";
import { UserListControls } from "./UserListControls";

interface UserListProps {
  users: User[];
  pendingVerificationUserIds: string[];
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onToggleStatus: (userId: string) => void;
  onDelete: (userId: string) => void;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  pagination?: PaginationMeta;
  isLoading?: boolean;
  loadingUserIds?: Set<string>;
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
}

export function UserList({
  users,
  pendingVerificationUserIds,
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
  const selectedStatusLabel =
    selectedStatus === "all"
      ? "All Status"
      : selectedStatus === "active"
        ? "Active"
        : selectedStatus === "inactive"
          ? "Inactive"
          : "Suspended";

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Users className="w-5 h-5 text-[#0033A0]" /> All Users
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
            ) : users.length === 0 ? (
              <div className="text-center text-muted-foreground py-6">
                No user found matching your search.
              </div>
            ) : (
              users.map((user) => (
                <UserListItem
                  key={user.id}
                  user={user}
                  isPendingVerification={pendingVerificationUserIds.includes(
                    user.id
                  )}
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
                <PaginationContent>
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
