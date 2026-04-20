/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProjectListSkeleton } from "./ProjectListSkeleton";

const itemSkeletonMock = vi.fn();

vi.mock(
  "@/components/project-database/project-list-item/item-skeleton",
  () => ({
    ItemSkeleton: () => {
      itemSkeletonMock();
      return <div data-testid="item-skeleton" />;
    },
  })
);

describe("ProjectListSkeleton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders three skeleton items by default", () => {
    render(<ProjectListSkeleton />);

    expect(screen.getAllByTestId("item-skeleton")).toHaveLength(3);
    expect(itemSkeletonMock).toHaveBeenCalledTimes(3);
  });

  it("renders the number of items given in props", () => {
    render(<ProjectListSkeleton items={2} />);

    expect(screen.getAllByTestId("item-skeleton")).toHaveLength(2);
  });

  it("renders no skeleton items when items is zero", () => {
    render(<ProjectListSkeleton items={0} />);

    expect(screen.queryByTestId("item-skeleton")).not.toBeInTheDocument();
  });
});
