/** @vitest-environment jsdom */
import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useUploadNavigationGuard } from "./useUploadNavigationGuard";

function getBeforeUnloadHandler(addSpy: { mock: { calls: unknown[][] } }) {
  const found = addSpy.mock.calls.find((c) => c[0] === "beforeunload");
  return found?.[1] as ((e: BeforeUnloadEvent) => void) | undefined;
}

function unloadEvent() {
  return {
    preventDefault: vi.fn(),
    returnValue: "",
  } as unknown as BeforeUnloadEvent;
}

describe("useUploadNavigationGuard", () => {
  afterEach(() => vi.restoreAllMocks());

  it.each(["uploading", "evaluating"] as const)(
    "warns before leaving the page while %s",
    (step) => {
      const add = vi.spyOn(window, "addEventListener");
      const remove = vi.spyOn(window, "removeEventListener");

      const { unmount } = renderHook(() => useUploadNavigationGuard(step));

      expect(add).toHaveBeenCalledWith("beforeunload", expect.any(Function));

      const handler = getBeforeUnloadHandler(add)!;
      const e = unloadEvent();
      handler(e);

      expect(e.preventDefault).toHaveBeenCalled();
      expect(e.returnValue).toBeTruthy();

      unmount();
      expect(remove).toHaveBeenCalledWith("beforeunload", handler);
    }
  );

  it("does not warn when idle", () => {
    const add = vi.spyOn(window, "addEventListener");
    renderHook(() => useUploadNavigationGuard("idle"));

    const handler = getBeforeUnloadHandler(add)!;
    const e = unloadEvent();
    handler(e);

    expect(e.preventDefault).not.toHaveBeenCalled();
  });
});
