"use client";

import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";

import { SidebarHeader } from "@/components/app-sidebar/sidebar-header";
import { SidebarSection } from "@/components/app-sidebar/sidebar-section";
import {
  administrationItems,
  evaluationItems,
} from "@/components/app-sidebar/config/sidebar.config";
import { useAuth } from "@/contexts/AuthContext";

export default function Sidebar() {
  const { state } = useSidebar();
  const { user } = useAuth();
  const expanded = state === "expanded";

  // Role-based visibility: ADMIN sees both sections, EVALUATOR sees only evaluation tools
  const showAdministration = user?.role === "ADMIN";
  const showEvaluationTools = true; // Both roles can see evaluation tools

  return (
    <ShadcnSidebar
      collapsible="icon"
      className={`border-r border-border transition-[width] duration-300 ease-in-out ${
        expanded ? "w-56 min-w-56" : "w-16 min-w-16"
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

        {showEvaluationTools && (
          <SidebarSection
            title="Evaluation Tools"
            items={evaluationItems}
            expanded={expanded}
          />
        )}
      </SidebarContent>
    </ShadcnSidebar>
  );
}
