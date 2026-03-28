import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import type { TourTooltipPosition } from "@/types/product-tour";

// Gap (px) between the target element and the tour card.
export const TOOLTIP_GAP = 15;
// Minimum distance from the viewport edge.
export const TOOLTIP_VIEWPORT_PAD = 12;
// Estimated card size before measurement to avoid layout jump.
export const TOOLTIP_EST_WIDTH = 384;
export const TOOLTIP_EST_HEIGHT = 260;
// Extra padding (px) around the highlighted element's spotlight.
export const SPOTLIGHT_PAD = 8;

export function getTooltipPositionStyle(
  rect: DOMRect | null,
  position: TourTooltipPosition,
  vw: number,
  vh: number,
  tooltipWidth: number,
  tooltipHeight: number
): CSSProperties {
  if (!rect) {
    return { left: "50%", top: "50%", transform: "translate(-50%, -50%)" };
  }

  const pad = TOOLTIP_VIEWPORT_PAD;
  const w = tooltipWidth;
  const h = tooltipHeight;

  if (position === "bottom") {
    let top = rect.bottom + TOOLTIP_GAP;
    if (top + h > vh - pad) top = rect.top - h - TOOLTIP_GAP;
    top = Math.max(pad, Math.min(top, vh - h - pad));
    let left = rect.left + rect.width / 2 - w / 2;
    left = Math.max(pad, Math.min(left, vw - w - pad));
    return { left: `${left}px`, top: `${top}px`, transform: "none" };
  }

  // Above the control — keeps room below for dropdowns that open downward.
  if (position === "top") {
    let top = rect.top - h - TOOLTIP_GAP;
    if (top < pad) top = rect.bottom + TOOLTIP_GAP;
    top = Math.max(pad, Math.min(top, vh - h - pad));
    let left = rect.left + rect.width / 2 - w / 2;
    left = Math.max(pad, Math.min(left, vw - w - pad));
    return { left: `${left}px`, top: `${top}px`, transform: "none" };
  }

  // Left of the control.
  let left = rect.left - w - TOOLTIP_GAP;
  if (left < pad) left = Math.min(rect.right + TOOLTIP_GAP, vw - w - pad);
  left = Math.max(pad, left);
  let top = rect.top + rect.height / 2 - h / 2;
  top = Math.max(pad, Math.min(top, vh - h - pad));
  return { left: `${left}px`, top: `${top}px`, transform: "none" };
}

const noopSubscribe = () => () => {};

// Returns true only after the component is mounted(rendered & added to the DOM) on the client side.
export function useClientMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}
