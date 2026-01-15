"use client";

import { useEffect } from "react";
import Header from "../../components/ui/header";
import { Sidebar } from "@/components/app-sidebar";
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar";

const SIDEBAR_WIDTH_EXPANDED = "14rem";
const SIDEBAR_WIDTH_COLLAPSED = "4rem";

function LayoutContent({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { state } = useSidebar();

  const sidebarWidth =
    state === "expanded" ? SIDEBAR_WIDTH_EXPANDED : SIDEBAR_WIDTH_COLLAPSED;

  useEffect(() => {
    const root = document.querySelector(
      '[class*="sidebar-wrapper"]'
    ) as HTMLElement;
    if (root) {
      root.style.setProperty(
        "--sidebar-width",
        state === "expanded" ? "14rem" : "16rem"
      );
      root.style.setProperty(
        "--sidebar-width-icon",
        state === "expanded" ? "3rem" : "4rem"
      );
    }
  }, [state]);

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#EDF4F7] ">
      <Sidebar />
      {/* Fixed Header */}
      <div
        className="flex fixed top-0 z-50 bg-white h-[69px] right-0 border-b border-[#D8E1E6] transition-[left,width] duration-300 ease-in-out"
        style={{
          left: sidebarWidth,
          width: `calc(100% - ${sidebarWidth})`,
        }}
      >
        <div className="flex-1 flex items-center min-w-0 h-full overflow-visible">
          <Header />
        </div>
      </div>
      {/* Main Content */}
      <main
        className="flex-1 overflow-y-auto overflow-x-hidden pt-[72px] px-6 pb-6 bg-[#EDF4F7] min-h-screen relative z-10 transition-[margin-left] duration-300 ease-in-out"
        style={{
          marginLeft: sidebarWidth,
        }}
      >
        <div className="min-h-full">{children}</div>
      </main>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <LayoutContent>{children}</LayoutContent>
    </SidebarProvider>
  );
}
