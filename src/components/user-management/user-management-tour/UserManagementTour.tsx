"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { ProductTour } from "@/components/product-tour";
import type { TourStep } from "@/types/product-tour";
import {
  TOUR_USER_LIST_DROPDOWN,
  TOUR_ADD_USER_WIZARD_STEP,
  TOUR_USER_ACTIONS_MENU,
  type TourUserListDropdownDetail,
  type TourAddUserWizardDetail,
  type TourUserActionsMenuDetail,
} from "@/constant/user-management/productTour.constants";
import {
  waitForWindowLoad,
  getFirstTourTargetRect,
  promoteEligibleUserActions,
} from "./userManagementTour.utils";

const USER_MANAGEMENT_TOUR_STEPS: TourStep[] = [
  {
    id: "add-user-button",
    title: "Add New User",
    description: "Click here to add a new user.",
    target: '[data-tour="add-user-button"]',
    position: "bottom",
  },
  {
    id: "search-bar",
    title: "Search Users",
    description: "Quickly find users by name or email.",
    target: '[data-tour="search-bar"]',
    position: "bottom",
  },
  {
    id: "filter-users",
    title: "Filter Users",
    description: "Filter the list by role and status.",
    target: '[data-tour="filter-users"]',
    position: "top",
  },
  {
    id: "sort-users",
    title: "Sort Users",
    description: "Change how users are ordered (name, date and evaluations).",
    target: '[data-tour="sort-users"]',
    position: "top",
  },
  {
    id: "view-user-details",
    title: "User details",
    description:
      "Click a user card to view full user details — email, role, office, evaluations, and more.",
    target: '[data-tour="user-card"]',
    position: "bottom",
  },
  {
    id: "user-actions",
    title: "Manage Users",
    description: "Deactivate or activate and delete a user from here.",
    target: '[data-tour="user-actions"]',
    position: "left",
  },
];

// Active only while this tour component is mounted.
const USER_MANAGEMENT_TOUR_BODY_STYLES = `
  body > div.fixed.z-100.pointer-events-auto {
    transition: none !important;
  }
  body > div.fixed.z-106 {
    transition: none !important;
  }
  body > div.fixed.z-120.max-w-sm {
    animation: none !important;
    opacity: 1 !important;
  }
`;

interface UserManagementTourProps {
  onComplete: () => void;
}

export function UserManagementTour({ onComplete }: UserManagementTourProps) {
  const [tourReady, setTourReady] = useState(false);
  const [hasEligibleTarget, setHasEligibleTarget] = useState(true);
  const promotionCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      await waitForWindowLoad();
      if (cancelled) return;

      if (document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          /* ignore */
        }
      }
      if (cancelled) return;

      const deadline = Date.now() + 4000;
      while (Date.now() < deadline) {
        const rect = getFirstTourTargetRect();
        if (rect && rect.width >= 1 && rect.height >= 1) break;
        await new Promise((r) => setTimeout(r, 32));
        if (cancelled) return;
      }

      // Wait for user cards so we can inspect which ellipsis menus are eligible.
      const cardDeadline = Date.now() + 2000;
      while (Date.now() < cardDeadline) {
        if (document.querySelector('[data-tour="user-card"]')) break;
        await new Promise((r) => setTimeout(r, 32));
        if (cancelled) return;
      }

      const { cleanup, found } = promoteEligibleUserActions();
      promotionCleanupRef.current = cleanup;
      setHasEligibleTarget(found);

      // Let the current React commit and any shell/layout transitions finish.
      await new Promise((r) => setTimeout(r, 0));
      if (cancelled) return;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!cancelled) setTourReady(true);
        });
      });
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  // Close dropdowns and restore demoted data-tour attributes on unmount.
  useEffect(() => {
    return () => {
      promotionCleanupRef.current?.();
      window.dispatchEvent(
        new CustomEvent<TourUserListDropdownDetail>(TOUR_USER_LIST_DROPDOWN, {
          detail: { mode: "closed" },
        })
      );
      window.dispatchEvent(
        new CustomEvent<TourUserActionsMenuDetail>(TOUR_USER_ACTIONS_MENU, {
          detail: { open: false },
        })
      );
    };
  }, []);

  const handleStepChange = (
    _stepIndex: number,
    stepId: string,
    isComplete: boolean
  ) => {
    if (isComplete) {
      window.dispatchEvent(
        new CustomEvent<TourUserListDropdownDetail>(TOUR_USER_LIST_DROPDOWN, {
          detail: { mode: "closed" },
        })
      );
      window.dispatchEvent(
        new CustomEvent<TourUserActionsMenuDetail>(TOUR_USER_ACTIONS_MENU, {
          detail: { open: false },
        })
      );
      return;
    }

    const stepDef = USER_MANAGEMENT_TOUR_STEPS.find((s) => s.id === stepId);
    if (stepDef) {
      const target = document.querySelector<HTMLElement>(stepDef.target);
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      target?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }

    // Open the matching filter / sort dropdown so users can see it highlighted.
    const mode =
      stepId === "filter-users"
        ? "filter"
        : stepId === "sort-users"
          ? "sort"
          : "closed";
    window.dispatchEvent(
      new CustomEvent<TourUserListDropdownDetail>(TOUR_USER_LIST_DROPDOWN, {
        detail: { mode },
      })
    );

    window.dispatchEvent(
      new CustomEvent<TourUserActionsMenuDetail>(TOUR_USER_ACTIONS_MENU, {
        detail: { open: stepId === "user-actions" },
      })
    );
  };

  const handleComplete = () => {
    // Reset wizard and close everything before handing control back to the page.
    window.dispatchEvent(
      new CustomEvent<TourAddUserWizardDetail>(TOUR_ADD_USER_WIZARD_STEP, {
        detail: { step: 1 },
      })
    );
    window.dispatchEvent(
      new CustomEvent<TourUserListDropdownDetail>(TOUR_USER_LIST_DROPDOWN, {
        detail: { mode: "closed" },
      })
    );
    window.dispatchEvent(
      new CustomEvent<TourUserActionsMenuDetail>(TOUR_USER_ACTIONS_MENU, {
        detail: { open: false },
      })
    );
    onComplete();
  };

  const steps = useMemo(() => {
    if (hasEligibleTarget) return USER_MANAGEMENT_TOUR_STEPS;
    return USER_MANAGEMENT_TOUR_STEPS.filter((s) => s.id !== "user-actions");
  }, [hasEligibleTarget]);

  if (!tourReady) return null;

  return (
    <>
      <style>{USER_MANAGEMENT_TOUR_BODY_STYLES}</style>
      <ProductTour
        steps={steps}
        onComplete={handleComplete}
        onStepChange={handleStepChange}
        storageKey="userGuideSeen"
      />
    </>
  );
}
