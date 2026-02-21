import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Search, Users } from "lucide-react";
import { UserListItem } from "@/components/user-management/user-list-items";
import type { User } from "@/types/user-management";

interface UserListProps {
  users: User[];
  pendingVerificationUserIds: string[];
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onToggleStatus: (userId: string) => void;
  onDelete: (userId: string) => void;
}

export function UserList({
  users,
  pendingVerificationUserIds,
  searchQuery,
  onSearchQueryChange,
  onToggleStatus,
  onDelete,
}: UserListProps) {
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
        <div className="space-y-2">
          {users.length === 0 ? (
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
              />
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
