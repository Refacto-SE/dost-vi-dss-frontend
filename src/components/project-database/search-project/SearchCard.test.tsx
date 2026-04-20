/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SearchCard } from "./SearchCard";

vi.mock("lucide-react", () => ({
  Search: () => <span data-testid="search-icon" />,
}));

vi.mock("@/components/ui/card", () => ({
  Card: ({ children }: { children: React.ReactNode }) => (
    <section>{children}</section>
  ),
  CardHeader: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  CardTitle: ({ children }: { children: React.ReactNode }) => (
    <h2>{children}</h2>
  ),
  CardDescription: ({ children }: { children: React.ReactNode }) => (
    <p>{children}</p>
  ),
  CardContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/components/ui/input", () => ({
  Input: ({
    value,
    onChange,
    placeholder,
  }: {
    value?: string;
    onChange?: (event: { target: { value: string } }) => void;
    placeholder?: string;
  }) => (
    <input
      placeholder={placeholder}
      value={value}
      onChange={(event) =>
        onChange?.({ target: { value: event.target.value } })
      }
    />
  ),
}));

describe("SearchCard", () => {
  it("renders the current search term and sends updates", () => {
    const onSearchChange = vi.fn();

    render(<SearchCard searchTerm="solar" onSearchChange={onSearchChange} />);

    expect(screen.getByText("Search Projects")).toBeInTheDocument();
    expect(
      screen.getByText("Find projects by title, company name, or sector")
    ).toBeInTheDocument();

    const input = screen.getByPlaceholderText("Search...");
    expect(input).toHaveValue("solar");

    fireEvent.change(input, { target: { value: "rice" } });
    expect(onSearchChange).toHaveBeenCalledWith("rice");
  });

  it("handles an empty search value", () => {
    const onSearchChange = vi.fn();

    render(<SearchCard searchTerm="solar" onSearchChange={onSearchChange} />);

    const input = screen.getByPlaceholderText("Search...");
    fireEvent.change(input, { target: { value: "" } });

    expect(onSearchChange).toHaveBeenCalledWith("");
  });
});
