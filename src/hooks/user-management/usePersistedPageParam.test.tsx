/** @vitest-environment jsdom */
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const replaceMock = vi.fn();
const useSearchParamsMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock }),
  usePathname: () => "/users",
  useSearchParams: () => useSearchParamsMock(),
}));

import { usePersistedPageParam } from "./usePersistedPageParam";

describe("usePersistedPageParam", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("reads the current page from the url and falls back to page 1", () => {
    useSearchParamsMock.mockReturnValue(new URLSearchParams("page=3"));
    expect(
      renderHook(() => usePersistedPageParam()).result.current.currentPage
    ).toBe(3);

    useSearchParamsMock.mockReturnValue(new URLSearchParams("page=0"));
    expect(
      renderHook(() => usePersistedPageParam()).result.current.currentPage
    ).toBe(1);
  });

  it("updates the page query param when the page changes", () => {
    useSearchParamsMock.mockReturnValue(new URLSearchParams("search=ada"));

    const { result } = renderHook(() => usePersistedPageParam());

    act(() => {
      result.current.handlePageChange(4);
    });

    expect(replaceMock).toHaveBeenCalledWith("/users?search=ada&page=4", {
      scroll: false,
    });
  });

  it("removes the page query param when changing back to page 1", () => {
    useSearchParamsMock.mockReturnValue(
      new URLSearchParams("page=4&search=ada")
    );

    const { result } = renderHook(() => usePersistedPageParam());

    act(() => {
      result.current.handlePageChange(1);
    });

    expect(replaceMock).toHaveBeenCalledWith("/users?search=ada", {
      scroll: false,
    });
  });
});
