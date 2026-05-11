/** @vitest-environment jsdom */
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SidebarUserFooter } from "./SidebarUserFooter";

const mocks = vi.hoisted(() => ({
  useSettingsProfile: vi.fn(() => ({
    data: { name: "Jane Doe", role: "EVALUATOR" },
    isLoading: false,
  })),
  useLogout: vi.fn(() => ({
    mutate: vi.fn(),
    isPending: false,
  })),
  useUpload: vi.fn(() => ({
    isUploading: false,
  })),
}));

vi.mock("@/hooks/settings", () => ({
  useSettingsProfile: () => mocks.useSettingsProfile(),
}));

vi.mock("@/hooks/auth", () => ({
  useLogout: () => mocks.useLogout(),
}));

vi.mock("@/contexts/upload.context", () => ({
  useUpload: () => mocks.useUpload(),
}));

vi.mock("@/components/ui/logout-dialog", () => ({
  LogoutDialog: () => null,
}));

describe("SidebarUserFooter", () => {
  it("disables the logout button while upload/evaluation is in progress", () => {
    mocks.useUpload.mockReturnValue({ isUploading: true });

    render(<SidebarUserFooter expanded />);

    expect(screen.getByRole("button", { name: "Log out" })).toBeDisabled();
  });
});
