"use client";

import {
  TOUR_USER_ACTIONS_MENU,
  type TourUserActionsMenuDetail,
} from "@/constant/user-management/productTour.constants";
import { cn } from "@/lib/utils";
import { useCallback, useEffect, useState, type RefObject } from "react";

export function useTourSyncedUserActionsMenu(
  triggerRef: RefObject<HTMLButtonElement | null>
) {
  const [open, setOpen] = useState(false);
  const [tourElevatedZ, setTourElevatedZ] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<TourUserActionsMenuDetail>).detail;
      if (!detail) return;

      const bumpTourLayout = () => {
        window.requestAnimationFrame(() => {
          window.dispatchEvent(new Event("resize"));
        });
      };

      if (!detail.open) {
        setOpen(false);
        setTourElevatedZ(false);
        return;
      }

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const anchor = document.querySelector<HTMLElement>(
            '[data-tour="user-actions"]'
          );
          const isTourTarget = Boolean(anchor) && triggerRef.current === anchor;
          setOpen(isTourTarget);
          setTourElevatedZ(isTourTarget);
          if (isTourTarget) bumpTourLayout();
        });
      });
    };

    window.addEventListener(TOUR_USER_ACTIONS_MENU, handler);
    return () => window.removeEventListener(TOUR_USER_ACTIONS_MENU, handler);
  }, [triggerRef]);

  const onOpenChange = useCallback((next: boolean) => {
    setOpen(next);
    if (!next) setTourElevatedZ(false);
  }, []);

  const contentClassName = cn(tourElevatedZ && "z-[118]");

  return { open, onOpenChange, contentClassName };
}
