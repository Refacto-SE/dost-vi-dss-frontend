"use client";

import { useEffect } from "react";
import { PROJECT_DATABASE_TOUR_STEP_EXPORT_ALL } from "@/constant/project-database";
import {
  applyExportStepTourTooltipPosition,
  clearProductTourCardInlinePosition,
  findProductTourCardElement,
} from "@/utils/project-database/projectDatabaseTourExportTooltip";

// Keeps the product-tour tooltip aligned with the export popover on the export step (RAF loop + cleanup).
export function ProjectDatabaseExportTourTooltipSync({
  activeStepId,
}: {
  activeStepId: string | null;
}) {
  useEffect(() => {
    if (activeStepId !== PROJECT_DATABASE_TOUR_STEP_EXPORT_ALL) {
      return;
    }

    let rafId = 0;
    const tick = () => {
      applyExportStepTourTooltipPosition();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearProductTourCardInlinePosition(findProductTourCardElement());
    };
  }, [activeStepId]);

  return null;
}
