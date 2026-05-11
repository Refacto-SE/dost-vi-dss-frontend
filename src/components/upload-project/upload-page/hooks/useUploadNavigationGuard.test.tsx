/** @vitest-environment jsdom */
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useUploadNavigationGuard } from "./useUploadNavigationGuard";

function getBeforeUnloadHandler(addSpy: { mock: { calls: unknown[][] } }) {
  const found = addSpy.mock.calls.find((c) => c[0] === "beforeunload");
  return found?.[1] as ((e: BeforeUnloadEvent) => void) | undefined;
}

function getPopStateHandler(addSpy: { mock: { calls: unknown[][] } }) {
  const found = addSpy.mock.calls.find((c) => c[0] === "popstate");
  return found?.[1] as ((e: PopStateEvent) => void) | undefined;
}

function unloadEvent() {
  return {
    preventDefault: vi.fn(),
    returnValue: "",
  } as unknown as BeforeUnloadEvent;
}

describe("useUploadNavigationGuard", () => {
  beforeEach(() => {
    vi.spyOn(window.history, "pushState").mockImplementation(() => {});
    vi.spyOn(window.history, "go").mockImplementation(() => {});
  });

  afterEach(() => vi.restoreAllMocks());

  it.each(["uploading", "evaluating"] as const)(
    "registers beforeunload and popstate listeners while %s",
    (step) => {
      const add = vi.spyOn(window, "addEventListener");
      const remove = vi.spyOn(window, "removeEventListener");

      const { unmount } = renderHook(() => useUploadNavigationGuard(step));

      // Sentinel entry should be pushed on first processing state
      expect(window.history.pushState).toHaveBeenCalledWith(
        { sentinel: true },
        ""
      );
      expect(add).toHaveBeenCalledWith("beforeunload", expect.any(Function));
      expect(add).toHaveBeenCalledWith("popstate", expect.any(Function));

      const handler = getBeforeUnloadHandler(add)!;
      const e = unloadEvent();
      handler(e);

      expect(e.preventDefault).toHaveBeenCalled();
      expect(e.returnValue).toContain("will interrupt the current process");

      unmount();
      expect(remove).toHaveBeenCalledWith("beforeunload", handler);
      expect(remove).toHaveBeenCalledWith("popstate", expect.any(Function));
    }
  );

  it("does NOT push a second sentinel or call history.go when step transitions from uploading to evaluating", () => {
    const { rerender } = renderHook<
      ReturnType<typeof useUploadNavigationGuard>,
      { step: "uploading" | "evaluating" }
    >(({ step }) => useUploadNavigationGuard(step), {
      initialProps: { step: "uploading" },
    });

    // Sentinel pushed once on entering processing
    expect(window.history.pushState).toHaveBeenCalledTimes(1);

    // Transition to evaluating
    rerender({ step: "evaluating" });

    // No extra sentinel push, no history.go (which would trigger popstate)
    expect(window.history.pushState).toHaveBeenCalledTimes(1);
    expect(window.history.go).not.toHaveBeenCalled();
  });

  it("shows the guard dialog and allows confirming leave", () => {
    const add = vi.spyOn(window, "addEventListener");

    const { result } = renderHook(() => useUploadNavigationGuard("evaluating"));

    expect(result.current.showGuardDialog).toBe(false);

    const popStateHandler = getPopStateHandler(add)!;

    act(() => {
      popStateHandler(new PopStateEvent("popstate"));
    });

    // Re-pushes sentinel and opens dialog
    expect(result.current.showGuardDialog).toBe(true);

    // Confirm leave: closes dialog and navigates back
    act(() => {
      result.current.onConfirmLeave();
    });

    expect(result.current.showGuardDialog).toBe(false);
    expect(window.history.go).toHaveBeenCalledWith(-2);
  });

  it("closes the dialog without navigating when cancel is clicked", () => {
    const add = vi.spyOn(window, "addEventListener");

    const { result } = renderHook(() => useUploadNavigationGuard("evaluating"));

    const popStateHandler = getPopStateHandler(add)!;

    act(() => {
      popStateHandler(new PopStateEvent("popstate"));
    });

    expect(result.current.showGuardDialog).toBe(true);

    act(() => {
      result.current.onCancelLeave();
    });

    expect(result.current.showGuardDialog).toBe(false);
    expect(window.history.go).not.toHaveBeenCalled();
  });

  it("removes the sentinel via history.go(-1) when step returns to idle", () => {
    const { rerender } = renderHook<
      ReturnType<typeof useUploadNavigationGuard>,
      { step: "evaluating" | "idle" }
    >(({ step }) => useUploadNavigationGuard(step), {
      initialProps: { step: "evaluating" },
    });

    expect(window.history.pushState).toHaveBeenCalledTimes(1);

    rerender({ step: "idle" });

    // Sentinel removed now that processing is done
    expect(window.history.go).toHaveBeenCalledWith(-1);
  });

  it("does not warn when idle", () => {
    const add = vi.spyOn(window, "addEventListener");
    renderHook(() => useUploadNavigationGuard("idle"));

    expect(getBeforeUnloadHandler(add)).toBeUndefined();
    expect(getPopStateHandler(add)).toBeUndefined();
    expect(window.history.pushState).not.toHaveBeenCalled();
  });
});
