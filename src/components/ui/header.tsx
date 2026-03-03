"use client";

import { useState } from "react";
import { PanelsLeftBottom, LogOut } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";
import { UserProfile } from "./user-profile";
import { LogoutDialog } from "./logout-dialog";
import { useLogout } from "@/hooks/auth";
import { useSettingsProfile } from "@/hooks/settings";

export default function Header() {
  const { state, toggleSidebar } = useSidebar();
  const { data: user, isLoading } = useSettingsProfile();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const handleLogoutClick = () => {
    setShowLogoutDialog(true);
  };

  const handleLogoutConfirm = () => {
    logout();
    setShowLogoutDialog(false);
  };

  const getDisplayName = () => {
    if (!user) return "Guest";
    if (user.data.name?.trim()) return user.data.name.trim();

    return "Guest";
  };

  const userName = getDisplayName();
  const userRole = user?.data.role || "";

  // Show loading skeleton while fetching profile
  if (isLoading) {
    return (
      <header className="w-full flex items-center justify-between px-4 py-2 bg-white min-w-0">
        <div className="flex items-center gap-3 min-w-0 flex-1 overflow-hidden">
          <button
            className="p-2 rounded-full hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer shrink-0"
            aria-label={
              state === "expanded" ? "Collapse sidebar" : "Expand sidebar"
            }
            onClick={toggleSidebar}
          >
            <PanelsLeftBottom
              className={`h-6 w-6 text-blue-700 transition-transform ${state === "collapsed" ? "rotate-0" : "rotate-180"}`}
            />
          </button>
          <div className="flex flex-col gap-0 min-w-0 overflow-hidden">
            <span className="text-xl font-semibold text-gray-800 truncate">
              DOST VI Decision Support System
            </span>
            <span className="mt-1 text-xs text-gray-500 truncate">
              SETUP Program Evaluation Platform
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0 ml-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gray-200 animate-pulse"></div>
            <div className="flex flex-col gap-1">
              <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-3 w-16 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="w-full flex items-center justify-between px-4 py-2 bg-white min-w-0">
      <div className="flex items-center gap-3 min-w-0 flex-1 overflow-hidden">
        <button
          className="p-2 rounded-full hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer shrink-0"
          aria-label={
            state === "expanded" ? "Collapse sidebar" : "Expand sidebar"
          }
          onClick={toggleSidebar}
        >
          <PanelsLeftBottom
            className={`h-6 w-6 text-blue-700 transition-transform ${state === "collapsed" ? "rotate-0" : "rotate-180"}`}
          />
        </button>
        <div className="flex flex-col gap-0 min-w-0 overflow-hidden">
          <span className="text-xl font-semibold text-gray-800 truncate">
            DOST VI Decision Support System
          </span>
          <span className="mt-1 text-xs text-gray-500 truncate">
            SETUP Program Evaluation Platform
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0 ml-4">
        <div className="flex items-center gap-2">
          <UserProfile name={user ? userName : undefined} />
          <div className="flex flex-col leading-tight">
            <span className="text-gray-800 font-medium" title={userName}>
              {userName}
            </span>
            {userRole && (
              <span className="text-xs text-gray-500 capitalize">
                {userRole.toLowerCase()}
              </span>
            )}
          </div>
        </div>
        <button
          className="p-2 rounded-full hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer disabled:opacity-50"
          aria-label="Log out"
          onClick={handleLogoutClick}
          disabled={isLoggingOut}
          title="Log out"
        >
          <LogOut className="h-6 w-6 text-red-500" />
        </button>
      </div>

      <LogoutDialog
        open={showLogoutDialog}
        onOpenChange={setShowLogoutDialog}
        onConfirm={handleLogoutConfirm}
        isLoggingOut={isLoggingOut}
      />
    </header>
  );
}
