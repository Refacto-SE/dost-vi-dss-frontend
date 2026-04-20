"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";

import { SidebarHeader } from "@/components/app-sidebar/sidebar-header";
import { SidebarSection } from "@/components/app-sidebar/sidebar-section";
import { SidebarUserFooter } from "@/components/app-sidebar/sidebar-user-footer";
import {
  administrationItems,
  evaluationItems,
} from "@/components/app-sidebar/config/sidebar.config";
import { useAuth } from "@/contexts/auth.context";

const TABLET_RANGE_MEDIA = "(min-width: 768px) and (max-width: 1023px)";

export default function Sidebar() {
  const { state, setOpen, isMobile, setOpenMobile } = useSidebar();
  const pathname = usePathname();
  const tabletDefaultAppliedRef = useRef(false);
  const { user } = useAuth();
  const expanded = isMobile || state === "expanded";

  useLayoutEffect(() => {
    if (typeof window === "undefined" || tabletDefaultAppliedRef.current) {
      return;
    }
    tabletDefaultAppliedRef.current = true;
    if (window.matchMedia("(max-width: 767px)").matches) {
      return;
    }
    if (window.matchMedia(TABLET_RANGE_MEDIA).matches) {
      setOpen(false);
    }
  }, [setOpen]);

  useEffect(() => {
    if (isMobile) {
      setOpenMobile(false);
    }
  }, [pathname, isMobile, setOpenMobile]);

  const showAdministration = user?.role === "ADMIN";

  return (
    <ShadcnSidebar
      collapsible="icon"
      className={`border-r border-border/80 bg-white/90 shadow-[1px_0_0_rgba(15,23,42,0.04)] backdrop-blur-sm transition-[width] duration-300 ease-in-out ${
        expanded ? "w-64 min-w-64" : "w-16 min-w-16"
      }`}
      data-state={state}
    >
      <SidebarContent className="overflow-y-auto">
        <SidebarHeader expanded={expanded} />

        <div
          className={`transition-all duration-300 overflow-hidden ${
            expanded ? "opacity-100 max-h-2 -mt-3" : "opacity-0 max-h-0"
          }`}
        >
          <SidebarSeparator />
        </div>

        {showAdministration && (
          <>
            <SidebarSection
              title="Administration"
              items={administrationItems}
              expanded={expanded}
            />

            <div
              className={`transition-all duration-300 overflow-hidden ${
                expanded ? "opacity-100 max-h-2" : "opacity-0 max-h-0"
              }`}
            >
              <SidebarSeparator />
            </div>
          </>
        )}

        <SidebarSection
          title="Evaluation Tools"
          items={evaluationItems}
          expanded={expanded}
        />
      </SidebarContent>
      <SidebarFooter className="px-4 py-2">
        <SidebarUserFooter expanded={expanded} />
      </SidebarFooter>
    </ShadcnSidebar>
  );
}
