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

export function UserManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [newUser, setNewUser] = useState<SignupData>({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    role: "EVALUATOR",
    office: "",
    position: "",
  });

  const {
    data: users = [],
    error: usersError,
    isLoading: usersLoading,
  } = useUsers();
  const { data: summary, isLoading: summaryLoading } = useUserSummary();
  const createUserMutation = useCreateUser();
  const updateUserStatusMutation = useUpdateUserStatus();
  const deleteUserMutation = useDeleteUser();

  useEffect(() => {
    if (usersError) {
      toast.error(getErrorMessage(usersError));
    }
  }, [usersError]);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const fallbackSummary = useMemo(() => {
    return {
      totalUsers: users.length,
      activeUsers: users.filter((u) => u.status === "active").length,
      adminCount: users.filter((u) => u.role === "admin").length,
      evaluatorCount: users.filter((u) => u.role === "evaluator").length,
      totalEvaluations: users.reduce((sum, user) => sum + user.evaluations, 0),
    };
  }, [users]);

  const effectiveSummary = summary ?? fallbackSummary;

  const handleAddUser = async () => {
    if (
      !newUser.firstName ||
      !newUser.lastName ||
      !newUser.email ||
      !newUser.password
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const createdUser = await createUserMutation.mutateAsync(newUser);
      setNewUser({
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        role: "EVALUATOR",
        office: "",
        position: "",
      });
      setIsAddUserOpen(false);
      toast.success(`User ${createdUser.name} added successfully`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleToggleStatus = async (userId: string) => {
    const user = users.find((u) => u.id === userId);
    if (!user) return;

    try {
      const nextStatus = user.status === "active" ? "INACTIVE" : "ACTIVE";
      await updateUserStatusMutation.mutateAsync({
        userId,
        status: nextStatus,
      });
      toast.success(`${user.name} status updated`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleDeleteUser = async (userId: string) => {
    const user = users.find((u) => u.id === userId);
    try {
      await deleteUserMutation.mutateAsync(userId);
      if (user) {
        toast.success(`${user.name} removed from system`);
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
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
      {usersLoading || summaryLoading ? (
        <div className="h-32 bg-muted rounded-lg animate-pulse" />
      ) : (
        <UserStatsCards
          totalUsers={effectiveSummary.totalUsers}
          activeUsers={effectiveSummary.activeUsers}
          adminCount={effectiveSummary.adminCount}
          evaluatorCount={effectiveSummary.evaluatorCount}
          totalEvaluations={effectiveSummary.totalEvaluations}
        />
      )}

      {/* Users List */}
      <UserList
        users={filteredUsers}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDeleteUser}
      />
    </div>
  );
}
