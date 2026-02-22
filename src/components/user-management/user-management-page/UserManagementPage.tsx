"use client";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { UserList } from "@/components/user-management/user-list";
import { UserStatsCards } from "@/components/user-management/user-stats";
import { AddUserDialog } from "@/components/ui/";
import { getErrorMessage } from "@/lib/errors";
import { SignupData } from "@/types/auth/auth.types";
import {
  useCreateUser,
  useDeleteUser,
  useUpdateUserStatus,
  useUsers,
  useUserSummary,
} from "@/hooks/user-management";
import {
  INITIAL_USER_FORM_STATE,
  USER_MANAGEMENT_MESSAGES,
} from "@/constant/user-management";
import {
  isPasswordValid,
  calculateUsersSummary,
} from "@/utils/user management";

export function UserManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [pendingVerificationUserIds, setPendingVerificationUserIds] = useState<
    string[]
  >([]);
  const [loadingUserIds, setLoadingUserIds] = useState<Set<string>>(new Set());
  const [newUser, setNewUser] = useState<SignupData>(INITIAL_USER_FORM_STATE);

  const {
    data: usersData,
    error: usersError,
    isLoading: usersLoading,
  } = useUsers(currentPage, 5, searchQuery);
  const { data: summary, isLoading: summaryLoading } = useUserSummary();
  const createUserMutation = useCreateUser();
  const updateUserStatusMutation = useUpdateUserStatus();
  const deleteUserMutation = useDeleteUser();

  useEffect(() => {
    if (usersError) {
      toast.error(getErrorMessage(usersError));
    }
  }, [usersError]);

  const users = usersData?.users ?? [];
  const pagination = usersData?.pagination;

  const filteredUsers = users;

  const fallbackSummary = useMemo(() => calculateUsersSummary(users), [users]);

  const effectiveSummary = summary ?? fallbackSummary;

  const handleAddUser = async () => {
    if (
      !newUser.firstName ||
      !newUser.lastName ||
      !newUser.email ||
      !newUser.password
    ) {
      toast.error(USER_MANAGEMENT_MESSAGES.MISSING_REQUIRED_FIELDS);
      return;
    }

    if (!isPasswordValid(newUser.password)) {
      toast.error(USER_MANAGEMENT_MESSAGES.INVALID_PASSWORD);
      return;
    }

    try {
      const createdUser = await createUserMutation.mutateAsync(newUser);
      setPendingVerificationUserIds((previous) =>
        previous.includes(createdUser.id)
          ? previous
          : [...previous, createdUser.id]
      );
      setNewUser(INITIAL_USER_FORM_STATE);
      setIsAddUserOpen(false);
      toast.success(
        USER_MANAGEMENT_MESSAGES.ADD_USER_SUCCESS(createdUser.name)
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleToggleStatus = async (userId: string) => {
    const user = users.find((u) => u.id === userId);
    if (!user) return;

    setLoadingUserIds((prev) => new Set(prev).add(userId));
    try {
      const nextStatus = user.status === "active" ? "SUSPENDED" : "ACTIVE";
      await updateUserStatusMutation.mutateAsync({
        userId,
        status: nextStatus,
      });
      toast.success(USER_MANAGEMENT_MESSAGES.UPDATE_STATUS_SUCCESS(user.name));
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoadingUserIds((prev) => {
        const updated = new Set(prev);
        updated.delete(userId);
        return updated;
      });
    }
  };

  const handleDeleteUser = async (userId: string) => {
    const user = users.find((u) => u.id === userId);
    setLoadingUserIds((prev) => new Set(prev).add(userId));
    try {
      await deleteUserMutation.mutateAsync(userId);
      setPendingVerificationUserIds((previous) =>
        previous.filter((id) => id !== userId)
      );
      if (user) {
        toast.success(USER_MANAGEMENT_MESSAGES.DELETE_USER_SUCCESS(user.name));
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoadingUserIds((prev) => {
        const updated = new Set(prev);
        updated.delete(userId);
        return updated;
      });
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 ">
      {/* Header */}
      <div className="flex items-center justify-between mt-7">
        <div>
          <h1 className="text-3xl font-bold text-[#0033A0]">User Management</h1>
          <p className="text-muted-foreground">
            Manage system users and permissions
          </p>
        </div>
        <AddUserDialog
          open={isAddUserOpen}
          onOpenChange={setIsAddUserOpen}
          newUser={newUser}
          setNewUser={setNewUser}
          onAddUser={handleAddUser}
        />
      </div>

      {/* Stats */}
      <UserStatsCards
        totalUsers={effectiveSummary.totalUsers}
        adminCount={effectiveSummary.adminCount}
        evaluatorCount={effectiveSummary.evaluatorCount}
        totalEvaluations={effectiveSummary.totalEvaluations}
        isLoading={summaryLoading}
      />

      {/* Users List */}
      <UserList
        users={filteredUsers}
        pendingVerificationUserIds={pendingVerificationUserIds}
        loadingUserIds={loadingUserIds}
        searchQuery={searchQuery}
        onSearchQueryChange={(query) => {
          setSearchQuery(query);
          setCurrentPage(1); // Reset to first page on search
        }}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDeleteUser}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        pagination={pagination}
        isLoading={usersLoading}
      />
    </div>
  );
}
