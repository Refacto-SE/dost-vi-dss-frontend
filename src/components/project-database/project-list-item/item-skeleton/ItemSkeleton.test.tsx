/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const skeletonMock = vi.fn();

vi.mock("@/components/ui/skeleton", () => ({
  Skeleton: ({ className }: { className?: string }) => {
    skeletonMock(className);
    return <div data-testid="skeleton" className={className} />;
  },
}));

import { ItemSkeleton } from "./ItemSkeleton";

describe("ItemSkeleton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the loading container and all placeholder blocks", () => {
    render(<ItemSkeleton />);

    expect(screen.getByLabelText("Loading project")).toHaveAttribute(
      "aria-busy",
      "true"
    );
    expect(screen.getAllByTestId("skeleton")).toHaveLength(19);
  });

  it("includes the main action button placeholder", () => {
    render(<ItemSkeleton />);

    expect(skeletonMock).toHaveBeenCalledWith(
      "col-span-2 row-start-2 h-9 w-full rounded-md lg:order-2 lg:col-span-1 lg:row-start-1 lg:w-28"
    );
  });
});
