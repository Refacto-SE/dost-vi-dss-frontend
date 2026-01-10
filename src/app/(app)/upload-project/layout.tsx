"use client";

import { useEffect } from "react";
import Header from "../../components/ui/header";
import { Sidebar } from "@/components/app-sidebar";
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar";

function LayoutContent({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { state } = useSidebar();

  return (
<<<<<<<< HEAD:src/components/app-layout/AppLayout.tsx
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#EDF4F7] ">
========
    <div className="flex flex-col h-screen w-screen overflow-hidden ">
>>>>>>>> cbe1249 (refactor: add barrel export on project database and edit some ui's):src/app/(app)/upload-project/layout.tsx
      <Sidebar />
      {/* Fixed Header */}
      <div
        className="flex fixed top-0 z-30 bg-white h-[69px] right-0 border-b border-[#D8E1E6] transition-[left,width] duration-300 ease-in-out"
        style={{
          left:
            state === "expanded"
              ? "var(--sidebar-width)"
              : "var(--sidebar-width-icon)",
          width:
            state === "expanded"
              ? "calc(100% - var(--sidebar-width))"
              : "calc(100% - var(--sidebar-width-icon))",
        }}
      >
        <div className="flex-1 flex items-center min-w-0 h-full overflow-visible">
          <Header />
        </div>
      </div>
      {/* Main Content */}
      <main
        className="flex-1 overflow-auto overscroll-contain bg-[#EDF4F7] pt-[72px] transition-[margin-left] duration-300 ease-in-out"
        style={{
          marginLeft:
            state === "expanded"
              ? "var(--sidebar-width)"
              : "var(--sidebar-width-icon)",
        }}
      >
        {children}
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
