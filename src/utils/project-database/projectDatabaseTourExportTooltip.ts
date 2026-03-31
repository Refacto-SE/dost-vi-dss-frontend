/**
 * Positions the shared ProductTour card on the export step without changing
 * `@/components/product-tour`, `@/utils/product-tour`, or `@/types/product-tour`.
 *
 * Uses the open export popover panel when visible; otherwise the Export trigger
 * (`ExportPopover`) so the tour stays aligned when the popover is collapsed.
 */

export const PROJECT_DB_EXPORT_TOUR_PANEL_SELECTOR =
  '[data-project-db-tour="export-popover-panel"]';

export const PROJECT_DB_EXPORT_TOUR_TRIGGER_SELECTOR =
  '[data-tour="project-database-export"]';

const VIEWPORT_PAD = 12;
const GAP_FROM_PANEL = 16;

/** Tour card root: fixed portal under `body` that contains the Skip control. */
export function findProductTourCardElement(): HTMLElement | null {
  for (const el of document.body.querySelectorAll(":scope > div")) {
    if (!(el instanceof HTMLElement)) continue;
    if (getComputedStyle(el).position !== "fixed") continue;
    if (!el.classList.contains("max-w-sm")) continue;
    const hasSkip = Array.from(el.querySelectorAll("button")).some((b) =>
      (b.textContent ?? "").includes("Skip")
    );
    if (hasSkip) return el;
  }
  return null;
}

function getExportStepAnchorRect(): DOMRect | null {
  const panel = document.querySelector(PROJECT_DB_EXPORT_TOUR_PANEL_SELECTOR);
  if (panel instanceof HTMLElement) {
    const r = panel.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return r;
  }
  const trigger = document.querySelector(
    PROJECT_DB_EXPORT_TOUR_TRIGGER_SELECTOR
  );
  if (trigger instanceof HTMLElement) {
    return trigger.getBoundingClientRect();
  }
  return null;
}

export function applyExportStepTourTooltipPosition(): void {
  const pr = getExportStepAnchorRect();
  const card = findProductTourCardElement();
  if (!pr || !card) return;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = card.offsetWidth;
  const h = card.offsetHeight;

  let left = pr.left - w - GAP_FROM_PANEL;
  let top = pr.top + (pr.height - h) / 2;

  if (left < VIEWPORT_PAD) {
    left = pr.right + GAP_FROM_PANEL;
  }

  left = Math.max(VIEWPORT_PAD, Math.min(left, vw - w - VIEWPORT_PAD));
  top = Math.max(VIEWPORT_PAD, Math.min(top, vh - h - VIEWPORT_PAD));

  card.style.left = `${left}px`;
  card.style.top = `${top}px`;
  card.style.transform = "none";
  card.style.zIndex = "140";
}

export function clearProductTourCardInlinePosition(
  card: HTMLElement | null
): void {
  if (!card) return;
  card.style.removeProperty("left");
  card.style.removeProperty("top");
  card.style.removeProperty("transform");
  card.style.removeProperty("z-index");
}
