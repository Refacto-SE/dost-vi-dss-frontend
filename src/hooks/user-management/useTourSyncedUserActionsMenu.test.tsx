/** @vitest-environment jsdom */
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { TOUR_USER_ACTIONS_MENU } from "@/constant/user-management/productTour.constants";
import { useTourSyncedUserActionsMenu } from "./useTourSyncedUserActionsMenu";

describe("useTourSyncedUserActionsMenu", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      callback(0);
      return 1;
    });
  });

  it("starts closed", () => {
    const trigger = document.createElement("button");
    const { result } = renderHook(() =>
      useTourSyncedUserActionsMenu({ current: trigger })
    );

    expect(result.current.open).toBe(false);
    expect(result.current.contentClassName).toBe("");
  });

  it("opens and elevates the menu when the tour targets this trigger", () => {
    const trigger = document.createElement("button");
    trigger.setAttribute("data-tour", "user-actions");
    document.body.appendChild(trigger);

    const { result } = renderHook(() =>
      useTourSyncedUserActionsMenu({ current: trigger })
    );

    act(() => {
      window.dispatchEvent(
        new CustomEvent(TOUR_USER_ACTIONS_MENU, {
          detail: { open: true },
        })
      );
    });

    expect(result.current.open).toBe(true);
    expect(result.current.contentClassName).toBe("z-[118]");

    trigger.remove();
  });

  it("closes the menu when the tour closes or when onOpenChange(false) is called", () => {
    const trigger = document.createElement("button");
    trigger.setAttribute("data-tour", "user-actions");
    document.body.appendChild(trigger);

    const { result } = renderHook(() =>
      useTourSyncedUserActionsMenu({ current: trigger })
    );

    act(() => {
      window.dispatchEvent(
        new CustomEvent(TOUR_USER_ACTIONS_MENU, {
          detail: { open: true },
        })
      );
    });

    act(() => {
      result.current.onOpenChange(false);
    });

    expect(result.current.open).toBe(false);
    expect(result.current.contentClassName).toBe("");

    act(() => {
      window.dispatchEvent(
        new CustomEvent(TOUR_USER_ACTIONS_MENU, {
          detail: { open: false },
        })
      );
    });

    expect(result.current.open).toBe(false);

    trigger.remove();
  });
});
