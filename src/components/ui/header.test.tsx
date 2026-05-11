/** @vitest-environment jsdom */
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Header from "./header";

const mocks = vi.hoisted(() => ({
  useSidebar: vi.fn(() => ({
    state: "expanded" as const,
    toggleSidebar: vi.fn(),
    isMobile: false,
  })),
  useUpload: vi.fn(() => ({
    isUploading: false,
  })),
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("@/components/ui/sidebar", () => ({
  useSidebar: () => mocks.useSidebar(),
}));

vi.mock("@/components/ui/tooltip", () => ({
  TooltipProvider: ({ children }: { children: React.ReactNode }) => children,
  Tooltip: ({ children }: { children: React.ReactNode }) => children,
  TooltipTrigger: ({ children }: { children: React.ReactNode }) => children,
  TooltipContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/contexts/upload.context", () => ({
  useUpload: () => mocks.useUpload(),
}));

describe("Header", () => {
  it("keeps the user manual link enabled when no upload is in progress", () => {
    render(<Header />);

    const manualLink = screen.getByRole("link", { name: "User Manual" });

    expect(manualLink).toHaveAttribute("href", "/user-manual");
    expect(manualLink).toHaveAttribute("tabindex", "0");
    expect(manualLink).toHaveAttribute("aria-disabled", "false");
  });

  it("disables the user manual link while upload/evaluation is in progress", () => {
    mocks.useUpload.mockReturnValue({ isUploading: true });

    render(<Header />);

    const manualLink = screen.getByRole("link", { name: "User Manual" });

    expect(manualLink).toHaveAttribute("aria-disabled", "true");
    expect(manualLink).toHaveAttribute("tabindex", "-1");
  });
});
