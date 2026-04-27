"use client";
import { UserList } from "@/components/user-management/user-list";
import { UserStatsCards } from "@/components/user-management/user-stats";
import { AddUserDialog } from "@/components/ui/";
import { UserManagementTour } from "@/components/user-management/user-management-tour";
import { useUserManagementPage } from "@/hooks/user-management";
import { useOnboardingTour } from "@/hooks/useOnboardingTour";

export function UserManagement() {
  const { shouldShowTour, markPageTourDone } = useOnboardingTour();
  const showTour = shouldShowTour("user-management");

  const {
    searchQuery,
    setSearchQuery,
    currentPage,
    handlePageChange,
    selectedRole,
    setSelectedRole,
    selectedStatus,
    setSelectedStatus,
    selectedSort,
    setSelectedSort,
    isAddUserOpen,
    setIsAddUserOpen,
    loadingUserIds,
    newUser,
    setNewUser,
    paginatedUsers,
    effectiveSummary,
    serverPagination,
    usersLoading,
    summaryLoading,
    isCreatingUser,
    handleAddUser,
    handleToggleStatus,
    handleDeleteUser,
    handleResendTempPassword,
    handleAdminResetPassword,
  } = useUserManagementPage();

  const handleTourComplete = () => {
    markPageTourDone("user-management");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-primary">
            User Management
          </h1>
          <p className="text-slate-600">Manage system users and permissions</p>
        </div>
        <AddUserDialog
          open={isAddUserOpen}
          onOpenChange={setIsAddUserOpen}
          newUser={newUser}
          setNewUser={setNewUser}
          onAddUser={handleAddUser}
          isSubmitting={isCreatingUser}
        />
      </div>

      <UserStatsCards
        totalUsers={effectiveSummary.totalUsers}
        adminCount={effectiveSummary.adminCount}
        evaluatorCount={effectiveSummary.evaluatorCount}
        totalEvaluations={effectiveSummary.totalEvaluations}
        isLoading={summaryLoading}
      />

      <UserList
        users={paginatedUsers}
        onResendTempPassword={handleResendTempPassword}
        onAdminResetPassword={handleAdminResetPassword}
        loadingUserIds={loadingUserIds}
        searchQuery={searchQuery}
        onSearchQueryChange={(query) => {
          setSearchQuery(query);
          handlePageChange(1);
        }}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDeleteUser}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        pagination={serverPagination}
        isLoading={usersLoading}
        selectedRole={selectedRole}
        onRoleChange={(role) => {
          setSelectedRole(role);
          handlePageChange(1);
        }}
        selectedStatus={selectedStatus}
        onStatusChange={(status) => {
          setSelectedStatus(status);
          handlePageChange(1);
        }}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
      />

      {showTour && <UserManagementTour onComplete={handleTourComplete} />}
    </div>
  );
}
