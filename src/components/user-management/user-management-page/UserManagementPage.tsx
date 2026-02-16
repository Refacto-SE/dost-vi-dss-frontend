"use client";
import { useState } from "react";
import { toast } from "sonner";
import { UserList } from "@/components/user-management/user-list";
import { UserStatsCards } from "@/components/user-management/user-stats";
import { AddUserDialog } from "@/components/ui/";
import { mockUsers } from "@/data/mockUsers";
import { SignupData } from "@/types/auth/auth.types";
import type { User } from "@/types/user-management";

export function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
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

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddUser = () => {
    if (
      !newUser.firstName ||
      !newUser.lastName ||
      !newUser.email ||
      !newUser.password
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    const user: User = {
      id: `user-${Date.now()}`,
      name: `${newUser.firstName} ${newUser.lastName}`,
      email: newUser.email,
      role: newUser.role === "ADMIN" ? "admin" : "evaluator",
      status: "active",
      evaluations: 0,
      lastActive: "Just now",
      office: newUser.office,
      position: newUser.position,
    };

    setUsers([...users, user]);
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
    toast.success(`User ${user.name} added successfully`);
  };

  const handleToggleStatus = (userId: string) => {
    setUsers(
      users.map((user) =>
        user.id === userId
          ? {
              ...user,
              status: user.status === "active" ? "inactive" : "active",
            }
          : user
      )
    );
    const user = users.find((u) => u.id === userId);
    if (user) {
      toast.success(`${user.name} status updated`);
    }
  };

  const handleDeleteUser = (userId: string) => {
    const user = users.find((u) => u.id === userId);
    setUsers(users.filter((u) => u.id !== userId));
    if (user) {
      toast.success(`${user.name} removed from system`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 ">
      {/* Header */}
      <div className="flex items-center justify-between mt-7">
        <div>
          <h1 className="text-2xl font-bold text-[#0033A0]">User Management</h1>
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
        totalUsers={users.length}
        activeUsers={users.filter((u) => u.status === "active").length}
        adminCount={users.filter((u) => u.role === "admin").length}
        evaluatorCount={users.filter((u) => u.role === "evaluator").length}
        totalEvaluations={users.reduce((sum, u) => sum + u.evaluations, 0)}
      />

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
