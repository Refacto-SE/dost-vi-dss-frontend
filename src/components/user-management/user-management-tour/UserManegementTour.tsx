"use client";
import { useEffect } from "react";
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

interface UserManagementTourProps {
  onComplete: () => void;
}

export function UserManagementTour({ onComplete }: UserManagementTourProps) {
  // Close dropdowns on unmount (e.g. tour dismissed mid-way).
  useEffect(() => {
    return () => {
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
    stepIndex: number,
    stepId: string,
    isComplete: boolean
  ) => {
    // Always close the add-user dialog on each step.
    window.dispatchEvent(
      new CustomEvent("tour-modal", { detail: { showModal: false } })
    );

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
      new CustomEvent("tour-modal", { detail: { showModal: false } })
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

  return (
    <ProductTour
      steps={USER_MANAGEMENT_TOUR_STEPS}
      onComplete={handleComplete}
      onStepChange={handleStepChange}
      storageKey="userGuideSeen"
    />
  );
}
