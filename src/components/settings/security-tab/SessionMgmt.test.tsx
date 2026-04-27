/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { SessionMgmt } from "./SessionMgmt";
import { vi } from "vitest";

describe("SessionMgmt", () => {
  const baseSettings = { sessionTimeout: 60 };

  it("renders header and session timeout label", () => {
    render(
      <SessionMgmt
        systemSettings={baseSettings}
        onSessionTimeoutChange={vi.fn()}
        role={true}
        isSaving={false}
      />
    );

    expect(screen.getByText(/Session Management/i)).toBeInTheDocument();
    expect(screen.getByText(/Session Timeout/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Automatically log out after inactivity/i)
    ).toBeInTheDocument();
  });

  it("shows current timeout value in select", () => {
    render(
      <SessionMgmt
        systemSettings={{ sessionTimeout: 120 }}
        onSessionTimeoutChange={vi.fn()}
        role={true}
        isSaving={false}
      />
    );

    expect(screen.getByText(/2 hours/i)).toBeInTheDocument();
  });

  it("disables select when role is false", () => {
    render(
      <SessionMgmt
        systemSettings={baseSettings}
        onSessionTimeoutChange={vi.fn()}
        role={false}
        isSaving={false}
      />
    );

    expect(screen.getByRole("combobox")).toBeDisabled();
  });

  it("disables select when isSaving is true", () => {
    render(
      <SessionMgmt
        systemSettings={baseSettings}
        onSessionTimeoutChange={vi.fn()}
        role={true}
        isSaving={true}
      />
    );

    expect(screen.getByRole("combobox")).toBeDisabled();
  });
});
