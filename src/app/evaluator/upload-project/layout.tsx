"use client";

import Header from "../../../components/ui/header";
import { Sidebar } from "@/components/user-sidebar";
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar";

function LayoutContent({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { state } = useSidebar();

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden">
      {/* Fixed Sidebar - Full Height */}
      <div
        className={`fixed left-0 top-0 bottom-0 z-20 transition-[width] duration-300 ease-in-out ${state === "expanded" ? "w-56" : "w-16"}`}
      >
        <Sidebar />
      </div>
      {/* Fixed Header - Cannot scroll */}
      <div
        className={`flex fixed top-0 z-10 bg-white h-[73px] transition-[left,width] duration-300 ease-in-out ${state === "expanded" ? "left-56 w-[calc(100%-14rem)]" : "left-16 w-[calc(100%-4rem)]"} right-0`}
      >
        <div className="flex-1 flex items-center min-w-0 h-full overflow-visible">
          <Header />
        </div>
      </div>
      {/* Main Content */}
      <main
        className={`flex-1 overflow-auto pt-[73px] transition-[margin-left] duration-300 ease-in-out ${state === "expanded" ? "ml-56" : "ml-16"}`}
      >
        {children}
      </main>
    </div>
  );
}

export default function EvaluatorLayout({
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
