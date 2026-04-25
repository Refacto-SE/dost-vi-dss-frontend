"use client";

import { useCallback } from "react";
import { ProductTour } from "@/components/product-tour";
import type { ProductTourProps, TourStep } from "@/types/product-tour";

export const dashboardTourSteps: TourStep[] = [
  {
    id: "dash-date-filter",
    title: "Choose a time period",
    description:
      "Use these buttons to filter project success metrics by 30 days, 3 months, 6 months, or 1 year. For more flexibility, apply the custom filter to set a specific time range.",
    target: "#dash-date-filter",
    position: "bottom",
  },
  {
    id: "dash-sector-table",
    title: "Explore sector performance",
    description:
      "This section displays all sectors along with their average success rates, project counts, and performance trends. Use the search bar to quickly locate specific sectors. Selecting a sector row will filter the dashboard and reveal detailed success rate insights.",
    target: "#dash-sector-table",
    position: "top",
  },
  {
    id: "dash-success-trend-filter",
    title: "Adjust the graph scale",
    description:
      "Filters can be used to adjust the scale to display data monthly, quarterly, or yearly. If the selected period is shorter than 30 days, the graph will automatically switch to a daily scale.",
    target: "#dash-success-trend-filter",
    position: "top",
  },
  {
    id: "dash-recent-evaluations",
    title: "Check recent evaluations",
    description:
      "The most recent 5 projects are listed here. Click any of these evaluation entries to view detailed AI analysis results for that project.",
    target: "#dash-recent-evaluations",
    position: "top",
  },
];

export function getVerticalScrollParent(
  element: HTMLElement
): HTMLElement | null {
  let parent: HTMLElement | null = element.parentElement;
  while (parent && parent !== document.body) {
    const { overflowY } = getComputedStyle(parent);
    if (
      (overflowY === "auto" ||
        overflowY === "scroll" ||
        overflowY === "overlay") &&
      parent.scrollHeight > parent.clientHeight + 1
    ) {
      return parent;
    }
    parent = parent.parentElement;
  }
  return null;
}

export const SCROLL_STYLE = `
  body.tour-is-scrolling .z-100,
  body.tour-is-scrolling .z-106 {
    transition: none !important;
  }
`;

export function scrollElementIntoCenter(selector: string) {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const scroller = getVerticalScrollParent(el);

  document.body.classList.add("tour-is-scrolling");
  let scrollTimeout: ReturnType<typeof setTimeout>;
  const onScroll = () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      document.body.classList.remove("tour-is-scrolling");
      window.removeEventListener("scroll", onScroll, true);
    }, 150);
  };
  window.addEventListener("scroll", onScroll, true);

  if (scroller) {
    const sRect = scroller.getBoundingClientRect();
    const elementTopInContent = scroller.scrollTop + (rect.top - sRect.top);
    const elementCenter = elementTopInContent + rect.height / 2;
    const maxScroll = Math.max(
      0,
      scroller.scrollHeight - scroller.clientHeight
    );
    const targetTop = Math.min(
      maxScroll,
      Math.max(0, elementCenter - scroller.clientHeight / 2)
    );
    scroller.scrollTo({ top: targetTop, behavior: "smooth" });
    return;
  }

  const elementCenterY = rect.top + rect.height / 2 + window.scrollY;
  const targetY = Math.max(0, elementCenterY - window.innerHeight / 2);
  window.scrollTo({ top: targetY, behavior: "smooth" });
}

export type DashboardTourProps = Pick<
  ProductTourProps,
  "onComplete" | "onStepChange" | "storageKey"
>;

export function DashboardTour({
  onComplete,
  onStepChange,
  storageKey,
}: DashboardTourProps) {
  const handleStepChange = useCallback(
    (stepIndex: number, stepId: string, isComplete: boolean) => {
      if (!isComplete) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scrollElementIntoCenter(`#${stepId}`);
          });
        });
      }

      onStepChange?.(stepIndex, stepId, isComplete);
    },
    [onStepChange]
  );

  return (
    <>
      <style>{SCROLL_STYLE}</style>
      <ProductTour
        steps={dashboardTourSteps}
        onComplete={onComplete}
        onStepChange={handleStepChange}
        storageKey={storageKey}
      />
    </>
  );
}

export const DASHBOARD_TOUR_STORAGE_KEY =
  "dss-product-tour-dashboard-completed";
