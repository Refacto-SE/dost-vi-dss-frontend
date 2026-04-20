"use client";

import { useEffect, type CSSProperties } from "react";
import Header from "@/components/ui/header";
import { Sidebar } from "@/components/app-sidebar";
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const SIDEBAR_WIDTH_EXPANDED = "16rem";
const SIDEBAR_WIDTH_COLLAPSED = "4rem";

/** Matches `SIDEBAR_MOBILE_MEDIA` in ui/sidebar — reserve no rail width below 768px. */
const MOBILE_FULL_WIDTH = "max-md:!left-0 max-md:!w-full max-md:max-w-none";

function LayoutContent({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { state, isMobile } = useSidebar();

  const sidebarWidth = isMobile
    ? "0px"
    : state === "expanded"
      ? SIDEBAR_WIDTH_EXPANDED
      : SIDEBAR_WIDTH_COLLAPSED;

  useEffect(() => {
    const root = document.querySelector(
      '[class*="sidebar-wrapper"]'
    ) as HTMLElement;
    if (!root) return;
    if (isMobile) {
      root.style.setProperty("--sidebar-width", SIDEBAR_WIDTH_EXPANDED);
      root.style.setProperty("--sidebar-width-icon", "4rem");
      return;
    }
    root.style.setProperty(
      "--sidebar-width",
      state === "expanded" ? "16rem" : "4rem"
    );
    root.style.setProperty("--sidebar-width-icon", "4rem");
  }, [state, isMobile]);

  const dockedStyle: CSSProperties | undefined = isMobile
    ? { left: 0, width: "100%" }
    : {
        left: sidebarWidth,
        width: `calc(100% - ${sidebarWidth})`,
      };

  return (
    <div className="premium-page flex h-screen w-screen flex-col overflow-hidden bg-background">
      <Sidebar />
      {/* Fixed Header — avoid `right-0` + explicit width (over-constraint can leave a horizontal gap in some engines) */}
      <div
        className="fixed top-0 right-0 z-50 flex h-[69px] border-b border-slate-200/70 bg-white/72 shadow-[0_10px_28px_rgba(2,6,23,0.05)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/68 transition-[left,width] duration-300 ease-in-out"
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
        className="fixed top-[69px] bottom-0 right-0 z-10 min-h-0 overflow-x-hidden overflow-y-auto px-6 pt-6 pb-6 transition-[left,width] duration-300 ease-in-out"
        style={{
          left: sidebarWidth,
          width: `calc(100% - ${sidebarWidth})`,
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
