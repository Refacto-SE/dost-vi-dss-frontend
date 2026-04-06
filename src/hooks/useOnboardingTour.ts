"use client";

import { useCallback, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/auth.context";
import { completeTour } from "@/services/user.service";

// Define the required page tours that the user needs to complete
export type TourPageName =
  | "dashboard"
  | "user-management"
  | "upload"
  | "ai-prediction"
  | "recommendation"
  | "project-database"
  | "settings";

const COMPLETED_PAGES_STORAGE_KEY = "completed_tour_pages";

function getInitialCompletedPages(): Record<string, boolean> {
  try {
    const stored = localStorage.getItem(COMPLETED_PAGES_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (err) {
    console.error("Failed to parse completed tour pages", err);
  }
  return {};
}

export function useOnboardingTour() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [completedPages, setCompletedPages] = useState<Record<string, boolean>>(
    getInitialCompletedPages
  );

  const completeTourMutation = useMutation({
    mutationFn: completeTour,
    onSuccess: () => {
      // Invalidate user profile to update `is_first_login`
      queryClient.invalidateQueries({ queryKey: ["user", "profile"] });
    },
    onError: (err) => {
      console.error("Failed to complete tour on backend", err);
    },
  });

  const persistCompletedPages = (updatedPages: Record<string, boolean>) => {
    setCompletedPages(updatedPages);
    try {
      localStorage.setItem(
        COMPLETED_PAGES_STORAGE_KEY,
        JSON.stringify(updatedPages)
      );
    } catch (err) {
      console.error("Failed to save completed tour pages", err);
    }
  };

  const markPageTourDone = useCallback(
    (pageName: TourPageName) => {
      if (!user?.is_first_login) return;

      const updatedPages = { ...completedPages, [pageName]: true };
      persistCompletedPages(updatedPages);

      // Check if all required tours for this user's role are done
      const requiredPages: TourPageName[] = [
        "dashboard",
        "upload",
        "ai-prediction",
        "recommendation",
        "project-database",
        "settings",
      ];

      if (user.role === "ADMIN") {
        requiredPages.push("user-management");
      }

      const allDone = requiredPages.every((p) => updatedPages[p]);
      if (allDone) {
        completeTourMutation.mutate();
      }
    },
    [user, completedPages, completeTourMutation]
  );

  const skipAllTours = useCallback(() => {
    if (!user?.is_first_login) return;

    const requiredPages: TourPageName[] = [
      "dashboard",
      "upload",
      "ai-prediction",
      "recommendation",
      "project-database",
      "settings",
    ];
    if (user.role === "ADMIN") {
      requiredPages.push("user-management");
    }

    const updatedPages = { ...completedPages };
    requiredPages.forEach((p) => {
      updatedPages[p] = true;
    });

    persistCompletedPages(updatedPages);
    completeTourMutation.mutate();
  }, [user, completedPages, completeTourMutation]);

  const shouldShowTour = useCallback(
    (pageName: TourPageName) => {
      return !!user?.is_first_login && !completedPages[pageName];
    },
    [user, completedPages]
  );

  return {
    shouldShowTour,
    markPageTourDone,
    skipAllTours,
  };
}
