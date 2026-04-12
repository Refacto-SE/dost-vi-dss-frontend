/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const filterDropdownMock = vi.fn();
const sortDropdownMock = vi.fn();

vi.mock("lucide-react", () => ({
  Search: () => <span data-testid="search-icon" />,
}));

vi.mock("@/components/ui/input", () => ({
  Input: ({
    value,
    onChange,
    placeholder,
  }: {
    value: string;
    onChange: (event: { target: { value: string } }) => void;
    placeholder?: string;
  }) => (
    <input
      aria-label="search users"
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange({ target: { value: event.target.value } })}
    />
  ),
}));

vi.mock("./user-list-filter-dropdown", () => ({
  UserListFilterDropdown: (props: Record<string, unknown>) => {
    filterDropdownMock(props);
    return <div data-testid="filter-dropdown" />;
  },
}));

vi.mock("./user-list-sort-dropdown", () => ({
  UserListSortDropdown: (props: Record<string, unknown>) => {
    sortDropdownMock(props);
    return <div data-testid="sort-dropdown" />;
  },
}));

import { TOUR_USER_LIST_DROPDOWN } from "@/constant/user-management/productTour.constants";
import { UserListControls } from "./UserListControls";

describe("user-list-controls/UserListControls", () => {
  const defaultProps = {
    searchQuery: "john",
    onSearchQueryChange: vi.fn(),
    selectedRole: "all" as const,
    onRoleChange: vi.fn(),
    selectedStatus: "all" as const,
    onStatusChange: vi.fn(),
    selectedSort: "name-asc" as const,
    onSortChange: vi.fn(),
    selectedRoleLabel: "All Roles",
    selectedStatusLabel: "All Statuses",
    selectedSortLabel: "A-Z",
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      callback(0);
      return 1;
    });
  });

  it("renders the summary and forwards the search callback", () => {
    render(<UserListControls {...defaultProps} />);

    fireEvent.change(screen.getByLabelText("search users"), {
      target: { value: "ada" },
    });

    expect(defaultProps.onSearchQueryChange).toHaveBeenCalledWith("ada");
    expect(screen.getByText("All Roles")).toBeInTheDocument();
    expect(screen.getByText("All Statuses")).toBeInTheDocument();
    expect(screen.getByText("A-Z")).toBeInTheDocument();
  });

  it("passes the initial closed state to both dropdowns", () => {
    render(<UserListControls {...defaultProps} />);

    const filterProps = filterDropdownMock.mock.lastCall?.[0];
    const sortProps = sortDropdownMock.mock.lastCall?.[0];

    expect(filterProps).toMatchObject({
      filterMenuOpen: false,
      filterRoleOpen: false,
      filterStatusOpen: false,
      selectedRole: "all",
      selectedStatus: "all",
      filterContentZ: "",
      filterSubZ: "",
    });
    expect(sortProps).toMatchObject({
      sortMenuOpen: false,
      sortNameOpen: false,
      sortDateOpen: false,
      sortEvalOpen: false,
      selectedSort: "name-asc",
      selectedSortLabel: "A-Z",
      sortContentZ: "",
      sortSubZ: "",
    });
  });

  it("opens the filter assist state when the tour dispatches filter mode", () => {
    render(<UserListControls {...defaultProps} />);

    act(() => {
      window.dispatchEvent(
        new CustomEvent(TOUR_USER_LIST_DROPDOWN, {
          detail: { mode: "filter" },
        })
      );
    });

    const filterProps = filterDropdownMock.mock.lastCall?.[0];
    const sortProps = sortDropdownMock.mock.lastCall?.[0];

    expect(filterProps).toMatchObject({
      filterMenuOpen: true,
      filterRoleOpen: true,
      filterStatusOpen: true,
      filterContentZ: "z-[118]",
      filterSubZ: "z-[119]",
    });
    expect(sortProps).toMatchObject({
      sortMenuOpen: false,
      sortNameOpen: false,
      sortDateOpen: false,
      sortEvalOpen: false,
      sortContentZ: "",
      sortSubZ: "",
    });
  });

  it("switches to sort assist mode and closes all assists when requested", () => {
    render(<UserListControls {...defaultProps} />);

    act(() => {
      window.dispatchEvent(
        new CustomEvent(TOUR_USER_LIST_DROPDOWN, {
          detail: { mode: "sort" },
        })
      );
    });

    let filterProps = filterDropdownMock.mock.lastCall?.[0];
    let sortProps = sortDropdownMock.mock.lastCall?.[0];

    expect(filterProps).toMatchObject({
      filterMenuOpen: false,
      filterRoleOpen: false,
      filterStatusOpen: false,
    });
    expect(sortProps).toMatchObject({
      sortMenuOpen: true,
      sortNameOpen: true,
      sortDateOpen: true,
      sortEvalOpen: true,
      sortContentZ: "z-[118]",
      sortSubZ: "z-[119]",
    });

    act(() => {
      window.dispatchEvent(
        new CustomEvent(TOUR_USER_LIST_DROPDOWN, {
          detail: { mode: "closed" },
        })
      );
    });

    filterProps = filterDropdownMock.mock.lastCall?.[0];
    sortProps = sortDropdownMock.mock.lastCall?.[0];

    expect(filterProps).toMatchObject({
      filterMenuOpen: false,
      filterRoleOpen: false,
      filterStatusOpen: false,
      filterContentZ: "",
      filterSubZ: "",
    });
    expect(sortProps).toMatchObject({
      sortMenuOpen: false,
      sortNameOpen: false,
      sortDateOpen: false,
      sortEvalOpen: false,
      sortContentZ: "",
      sortSubZ: "",
    });
  });

  it("ignores tour events that do not include a detail payload", () => {
    render(<UserListControls {...defaultProps} />);

    act(() => {
      window.dispatchEvent(new Event(TOUR_USER_LIST_DROPDOWN));
    });

    const filterProps = filterDropdownMock.mock.lastCall?.[0];
    const sortProps = sortDropdownMock.mock.lastCall?.[0];

    expect(filterProps).toMatchObject({
      filterMenuOpen: false,
      filterRoleOpen: false,
      filterStatusOpen: false,
    });
    expect(sortProps).toMatchObject({
      sortMenuOpen: false,
      sortNameOpen: false,
      sortDateOpen: false,
      sortEvalOpen: false,
    });
  });
});
