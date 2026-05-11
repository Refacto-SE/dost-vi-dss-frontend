"use client";

import { useState } from "react";
import { LogOut, Shield, UserRound } from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { UserProfile } from "@/components/ui/user-profile";
import { LogoutDialog } from "@/components/ui/logout-dialog";
import { useLogout } from "@/hooks/auth";
import { useSettingsProfile } from "@/hooks/settings";
import { Badge } from "@/components/ui/badge";
import { useUpload } from "@/contexts/upload.context";

type SidebarUserFooterProps = {
  expanded: boolean;
};

export function SidebarUserFooter({ expanded }: SidebarUserFooterProps) {
  const { data: user, isLoading } = useSettingsProfile();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const { isUploading } = useUpload();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const isLogoutDisabled = isLoggingOut || isUploading;

  const handleLogoutConfirm = () => {
    logout();
    setShowLogoutDialog(false);
  };

  const userName = user?.name?.trim() || "Guest";
  const userRole = user?.role || "EVALUATOR";
  const isAdmin = userRole === "ADMIN";
  const roleLabel = isAdmin ? "Admin" : "Evaluator";
  const avatarFallbackClassName = isAdmin ? "bg-red-600" : "bg-blue-950";
  const roleBadgeClassName = isAdmin
    ? "w-fit bg-red-600 px-1.5 py-0.5 text-[10px] font-semibold text-white hover:bg-red-600"
    : "w-fit bg-blue-100 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 hover:bg-blue-100";

  if (isLoading) {
    return (
      <SidebarMenu>
        <SidebarMenuItem className="w-full">
          <div className="grid h-12 w-full grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-2 pr-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-full">
              <div className="h-7 w-7 rounded-full bg-gray-200 animate-pulse" />
            </div>
            <div
              className={`flex min-w-0 flex-col items-start gap-1 overflow-hidden transition-[opacity,max-width] duration-300 ease-in-out ${
                expanded ? "opacity-100 max-w-[220px]" : "opacity-0 max-w-0"
              }`}
            >
              <div className="h-3.5 w-24 rounded bg-gray-200 animate-pulse" />
              <div className="h-4 w-16 rounded-md bg-gray-200 animate-pulse" />
            </div>
          </div>
        </SidebarMenuItem>
      </SidebarMenu>
    );
  }

  return (
    <>
      <SidebarMenu>
        <SidebarMenuItem className="w-full">
          <div className="grid h-12 w-full grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-2 pr-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-full shrink-0">
              {expanded ? (
                <UserProfile
                  name={userName}
                  size="sm"
                  className="h-7 w-7"
                  fallbackClassName={avatarFallbackClassName}
                />
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <SidebarMenuButton
                      disabled={isLogoutDisabled}
                      aria-label="Account menu"
                      className="
                        h-7! w-7! p-0! rounded-full
                        group-data-[collapsible=icon]:h-7! group-data-[collapsible=icon]:w-7! group-data-[collapsible=icon]:p-0!
                        group-data-[collapsible=icon]:bg-transparent! group-data-[collapsible=icon]:hover:bg-transparent!
                        group-data-[collapsible=icon]:data-[state=open]:bg-transparent!
                        cursor-pointer disabled:cursor-not-allowed
                      "
                    >
                      <UserProfile
                        name={userName}
                        size="sm"
                        className="h-7 w-7"
                        fallbackClassName={avatarFallbackClassName}
                      />
                    </SidebarMenuButton>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    side="right"
                    align="end"
                    sideOffset={8}
                    className="w-56"
                  >
                    <div className="px-2 py-1.5">
                      <span className="block truncate text-sm font-semibold text-gray-900">
                        {userName}
                      </span>
                      <Badge variant="secondary" className={roleBadgeClassName}>
                        {isAdmin ? (
                          <Shield className="mr-1 h-3 w-3" />
                        ) : (
                          <UserRound className="mr-1 h-3 w-3" />
                        )}
                        {roleLabel}
                      </Badge>
                    </div>
                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                      onClick={() => setShowLogoutDialog(true)}
                      disabled={isLogoutDisabled}
                      className="cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      {isLoggingOut ? "Logging out..." : "Log out"}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>

            <div
              className={`flex min-w-0 items-center justify-between gap-1.5 overflow-hidden transition-[opacity,max-width] duration-300 ease-in-out ${
                expanded
                  ? "opacity-100 max-w-[220px]"
                  : "pointer-events-none opacity-0 max-w-0"
              }`}
            >
              <div className="min-w-0 flex flex-1 flex-col leading-tight">
                <span
                  className="truncate text-[13px] font-semibold text-gray-900"
                  title={userName}
                >
                  {userName}
                </span>
                <Badge variant="secondary" className={roleBadgeClassName}>
                  {isAdmin ? (
                    <Shield className="mr-1 h-3 w-3" />
                  ) : (
                    <UserRound className="mr-1 h-3 w-3" />
                  )}
                  {roleLabel}
                </Badge>
              </div>
              <button
                type="button"
                onClick={() => setShowLogoutDialog(true)}
                disabled={isLogoutDisabled}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-red-600 hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-red-300 disabled:opacity-50"
                aria-label="Log out"
                title={
                  isUploading
                    ? "Logout is unavailable during upload/evaluation"
                    : isLoggingOut
                      ? "Logging out..."
                      : "Log out"
                }
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </SidebarMenuItem>
      </SidebarMenu>

      <LogoutDialog
        open={showLogoutDialog}
        onOpenChange={setShowLogoutDialog}
        onConfirm={handleLogoutConfirm}
        isLoggingOut={isLoggingOut}
      />
    </>
  );
}
