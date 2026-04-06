"use client";

import { useCallback, useEffect, useState } from "react";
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

export function getOnboardingTourStorageKey(userId?: string | null) {
  return userId
    ? `${COMPLETED_PAGES_STORAGE_KEY}:${userId}`
    : COMPLETED_PAGES_STORAGE_KEY;
}

export function getRequiredTourPages(role?: string | null): TourPageName[] {
  const requiredPages: TourPageName[] = [
    "dashboard",
    "upload",
    "ai-prediction",
    "recommendation",
    "project-database",
    "settings",
  ];

  if (role === "ADMIN") {
    requiredPages.push("user-management");
  }

  return requiredPages;
}

export function getInitialCompletedPages(
  storageKey: string
): Record<string, boolean> {
  try {
    const stored = localStorage.getItem(storageKey);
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
  const storageKey = getOnboardingTourStorageKey(user?.id);
  const [completedPages, setCompletedPages] = useState<Record<string, boolean>>(
    () => getInitialCompletedPages(storageKey)
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    queueMicrotask(() => {
      setCompletedPages(getInitialCompletedPages(storageKey));
    });
  }, [storageKey]);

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

  const persistCompletedPages = useCallback(
    (
      updater:
        | Record<string, boolean>
        | ((current: Record<string, boolean>) => Record<string, boolean>)
    ) => {
      setCompletedPages((current) => {
        const nextPages =
          typeof updater === "function" ? updater(current) : updater;

        try {
          localStorage.setItem(storageKey, JSON.stringify(nextPages));
        } catch (err) {
          console.error("Failed to save completed tour pages", err);
        }

        return nextPages;
      });
    },
    [storageKey]
  );

  const markPageTourDone = useCallback(
    (pageName: TourPageName) => {
      if (!user?.is_first_login) return;

      persistCompletedPages((current) => {
        const nextPages = { ...current, [pageName]: true };
        const allDone = getRequiredTourPages(user.role).every(
          (page) => nextPages[page]
        );

        if (allDone) {
          completeTourMutation.mutate();
        }

        return nextPages;
      });
    },
    [user, completeTourMutation, persistCompletedPages]
  );

  const skipAllTours = useCallback(() => {
    if (!user?.is_first_login) return;

    persistCompletedPages((current) => {
      const nextPages = { ...current };
      getRequiredTourPages(user.role).forEach((page) => {
        nextPages[page] = true;
      });
      return nextPages;
    });
    completeTourMutation.mutate();
  }, [user, completeTourMutation, persistCompletedPages]);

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
