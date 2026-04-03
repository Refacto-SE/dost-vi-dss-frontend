"use client";

import { useEffect } from "react";
import { PROJECT_DATABASE_TOUR_STEP_EXPORT_ALL } from "@/constant/project-database";
import {
  applyExportStepTourTooltipPosition,
  clearProductTourCardInlinePosition,
  findProductTourCardElement,
  PROJECT_DB_EXPORT_TOUR_PANEL_SELECTOR,
  PROJECT_DB_EXPORT_TOUR_TRIGGER_SELECTOR,
} from "@/utils/project-database/projectDatabaseTourExportTooltip";

// Keeps the product-tour tooltip aligned with the export popover on the export step:
// reposition on scroll/resize, when anchor or card size changes (ResizeObserver), and
// when the portaled popover or tour card mounts (MutationObserver, rAF-coalesced).
export function ProjectDatabaseExportTourTooltipSync({
  activeStepId,
}: {
  activeStepId: string | null;
}) {
  useEffect(() => {
    if (activeStepId !== PROJECT_DATABASE_TOUR_STEP_EXPORT_ALL) {
      return;
    }

    const observedResizeTargets = new Set<Element>();
    const resizeObserver = new ResizeObserver(() => {
      applyExportStepTourTooltipPosition();
    });

    const observeResizeTarget = (node: Element | null) => {
      if (!node || observedResizeTargets.has(node)) return;
      observedResizeTargets.add(node);
      resizeObserver.observe(node);
    };

    const attachResizeTargets = () => {
      observeResizeTarget(
        document.querySelector(PROJECT_DB_EXPORT_TOUR_PANEL_SELECTOR)
      );
      observeResizeTarget(
        document.querySelector(PROJECT_DB_EXPORT_TOUR_TRIGGER_SELECTOR)
      );
      observeResizeTarget(findProductTourCardElement());
    };

    const reposition = () => {
      applyExportStepTourTooltipPosition();
      attachResizeTargets();
    };

    reposition();

    window.addEventListener("resize", reposition);
    document.addEventListener("scroll", reposition, {
      capture: true,
      passive: true,
    });

    let domMutationFrame = 0;
    const scheduleRepositionAfterDomChange = () => {
      cancelAnimationFrame(domMutationFrame);
      domMutationFrame = requestAnimationFrame(() => {
        domMutationFrame = 0;
        reposition();
      });
    };

    const mutationObserver = new MutationObserver(
      scheduleRepositionAfterDomChange
    );
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.removeEventListener("resize", reposition);
      document.removeEventListener("scroll", reposition, true);
      cancelAnimationFrame(domMutationFrame);
      mutationObserver.disconnect();
      resizeObserver.disconnect();
      clearProductTourCardInlinePosition(findProductTourCardElement());
    };
  }, [activeStepId]);

  return null;
}
