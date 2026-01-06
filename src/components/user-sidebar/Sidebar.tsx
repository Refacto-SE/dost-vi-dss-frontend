"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import dostLogo from "@/assets/images/dost.png";

import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";

import {
  LayoutDashboard,
  FileUp,
  BrainCircuit,
  Lightbulb,
  Database,
  Files,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";

const administrationItems = [
  { label: "Admin Dashboard", key: "admin-dashboard", icon: TrendingUp },
  { label: "User Management", key: "users", icon: Users },
];

const evaluationItems = [
  { label: "Dashboard", key: "dashboard", icon: LayoutDashboard },
  { label: "Upload Proposal", key: "upload", icon: FileUp },
  { label: "AI Prediction", key: "prediction", icon: BrainCircuit },
  { label: "Recommendations", key: "recommendations", icon: Lightbulb },
  { label: "Projects Database", key: "projects", icon: Database },
  { label: "Reports", key: "reports", icon: Files },
  { label: "Settings", key: "settings", icon: Settings },
];

export default function UserSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();

  const getHref = (key: string) => {
    if (key === "dashboard") return "/";
    if (key === "admin-dashboard") return "/admin-dashboard";
    if (key === "upload") return "/upload-page";
    return `/${key}`;
  };

  return (
    <ShadcnSidebar
      collapsible="icon"
      className={`border-r transition-[width] duration-300 ease-in-out ${state === "expanded" ? "w-56 min-w-56" : "w-16 min-w-16"}`}
      data-state={state}
      style={
        state === "collapsed"
          ? ({
              "--sidebar-width-icon": "4rem",
            } as React.CSSProperties)
          : undefined
      }
    >
      <SidebarContent className="overflow-y-auto">
        {/* Header */}
        <div
          className={`flex items-center py-4 transition-[padding,gap,margin] duration-300 ease-in-out ${
            state === "expanded"
              ? "gap-3 px-3 mb-0"
              : "justify-center px-0 gap-0 mb-6"
          }`}
        >
          {/* Logo Image */}
          <div className="w-10 h-10 shrink-0 flex-shrink-0 relative">
            <Image
              src={dostLogo}
              alt="DOST VI Logo"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
          </div>
          <div
            className={`leading-tight transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap ${
              state === "expanded"
                ? "opacity-100 max-w-[200px] ml-0"
                : "opacity-0 max-w-0 ml-0"
            }`}
          >
            <div className="font-semibold text-gray-800">DOST VI</div>
            <div className="text-xs text-gray-500">Decision Support System</div>
          </div>
        </div>

        <div
          className={`transition-all duration-300 overflow-hidden ${
            state === "expanded"
              ? "opacity-100 max-h-2 -mt-3"
              : "opacity-0 max-h-0 my-0"
          }`}
        >
          <SidebarSeparator />
        </div>

        {/* Administration Section */}
        <SidebarGroup
          className={`transition-[padding,margin] duration-300 ease-in-out ${state === "collapsed" ? "px-0 mt-0" : "px-2 mt-0"}`}
        >
          <SidebarGroupLabel
            className={`text-gray-500 font-medium uppercase text-xs px-2 py-2 transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap ${
              state === "expanded"
                ? "opacity-100 max-h-8"
                : "opacity-0 max-h-0 py-0"
            }`}
          >
            Administration
          </SidebarGroupLabel>
          <SidebarMenu className={state === "collapsed" ? "items-center" : ""}>
            {administrationItems.map((item) => {
              const href = getHref(item.key);
              const Icon = item.icon;
              const isActive = pathname === href;

              return (
                <SidebarMenuItem
                  key={item.key}
                  className={state === "collapsed" ? "flex justify-center" : ""}
                >
                  <SidebarMenuButton
                    asChild
                    isActive={isActive}
                    className={`${isActive ? "bg-blue-50 text-blue-700" : ""} ${
                      state === "collapsed"
                        ? "!justify-center !px-0 !text-center !mx-auto"
                        : ""
                    }`}
                  >
                    <Link
                      href={href}
                      className={`flex items-center transition-[gap] duration-300 ease-in-out ${
                        state === "expanded"
                          ? "gap-3 w-full"
                          : "justify-center gap-0"
                      }`}
                    >
                      <Icon className="!h-5 !w-5 shrink-0 text-gray-700" />
                      <span
                        className={`transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap font-medium ${
                          state === "expanded"
                            ? "opacity-100 max-w-[180px]"
                            : "opacity-0 max-w-0"
                        } ${isActive ? "text-blue-700" : "text-gray-800"}`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>

        {/* Separator */}
        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden ${
            state === "expanded"
              ? "opacity-100 max-h-1 my-0"
              : "opacity-0 max-h-0 my-0"
          }`}
        >
          <SidebarSeparator />
        </div>

        {/* Evaluation Tools Section */}
        <SidebarGroup
          className={`transition-[padding] duration-300 ease-in-out ${state === "collapsed" ? "px-0" : "px-2"}`}
        >
          <SidebarGroupLabel
            className={`text-gray-500 font-medium uppercase text-xs px-2 py-2 transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap ${
              state === "expanded"
                ? "opacity-100 max-h-8"
                : "opacity-0 max-h-0 py-0"
            }`}
          >
            Evaluation Tools
          </SidebarGroupLabel>
          <SidebarMenu className={state === "collapsed" ? "items-center" : ""}>
            {evaluationItems.map((item) => {
              const href = getHref(item.key);
              const Icon = item.icon;
              const isActive = pathname === href;

              return (
                <SidebarMenuItem
                  key={item.key}
                  className={state === "collapsed" ? "flex justify-center" : ""}
                >
                  <SidebarMenuButton
                    asChild
                    isActive={isActive}
                    className={`${isActive ? "bg-blue-50 text-blue-700" : ""} ${
                      state === "collapsed"
                        ? "!justify-center !px-0 !text-center !mx-auto"
                        : ""
                    }`}
                  >
                    <Link
                      href={href}
                      className={`flex items-center transition-[gap] duration-300 ease-in-out ${
                        state === "expanded"
                          ? "gap-3 w-full"
                          : "justify-center gap-0"
                      }`}
                    >
                      <Icon className="!h-5 !w-5 shrink-0 text-gray-700" />
                      <span
                        className={`transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap font-medium ${
                          state === "expanded"
                            ? "opacity-100 max-w-[180px]"
                            : "opacity-0 max-w-0"
                        } ${isActive ? "text-blue-700" : "text-gray-800"}`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </ShadcnSidebar>
  );
}
