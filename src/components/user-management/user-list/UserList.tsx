import { Input } from "@/components/ui/input";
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
import { Search, Users } from "lucide-react";
import { UserListItem } from "@/components/user-management/user-list-items";
import type { User, PaginationMeta } from "@/types/user-management";
import { generatePaginationItems } from "@/utils/user-management";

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
}: UserListProps) {
  const pageCount = pagination?.pageCount || 1;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#0033A0]" /> All Users
            </CardTitle>
            <CardDescription>
              Manage user accounts and permissions
            </CardDescription>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            {isLoading ? (
              // Skeleton loaders for list items
              [1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-40" />
                  </div>
                  <div className="flex gap-2">
                    <Skeleton className="h-8 w-8 rounded" />
                    <Skeleton className="h-8 w-8 rounded" />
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
                          : ""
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
                          : ""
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
