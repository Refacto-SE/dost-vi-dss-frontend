/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { SignupData } from "@/types/auth/auth.types";

const validateEmailMock = vi.fn();

vi.mock("lucide-react", () => ({
  UserPlus: () => <span data-testid="user-plus-icon" />,
  ChevronRight: () => <span data-testid="chevron-right-icon" />,
  ChevronLeft: () => <span data-testid="chevron-left-icon" />,
  Loader2: () => <span data-testid="loader-icon" />,
}));

vi.mock("@/lib/utils", () => ({
  cn: (...classes: Array<string | false | undefined>) =>
    classes.filter(Boolean).join(" "),
}));

vi.mock("@/utils/user-management/userManagementHelper", () => ({
  validateEmail: (email: string) => validateEmailMock(email),
}));

vi.mock("@/components/ui/button", () => ({
  Button: ({
    children,
    onClick,
    disabled,
    className,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
  }) => (
    <button className={className} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  ),
}));

vi.mock("@/components/ui/dialog", () => ({
  Dialog: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DialogContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DialogDescription: ({ children }: { children: React.ReactNode }) => (
    <p>{children}</p>
  ),
  DialogHeader: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DialogTitle: ({ children }: { children: React.ReactNode }) => (
    <h2>{children}</h2>
  ),
  DialogTrigger: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/components/ui/add-user-dialog-steps", () => ({
  Step1PersonalInfo: () => <div data-testid="step-1">Step 1 Content</div>,
  Step2OfficeRole: () => <div data-testid="step-2">Step 2 Content</div>,
}));

import { AddUserDialog } from "./add-user-dialog";

describe("AddUserDialog", () => {
  const baseUser: SignupData = {
    firstName: "Ada",
    lastName: "Lovelace",
    email: "ada@example.com",
    password: "",
    office: "Main Office",
    position: "Analyst",
    role: "ADMIN" as const,
  };

  it("renders step 1 first and enables next when personal info is valid", () => {
    validateEmailMock.mockReturnValue({ errorMessage: undefined });

    render(
      <AddUserDialog
        open
        onOpenChange={vi.fn()}
        newUser={baseUser}
        setNewUser={vi.fn()}
        onAddUser={vi.fn()}
      />
    );

    expect(screen.getByText("Step 1 of 2")).toBeInTheDocument();
    expect(screen.getByText("Personal Information")).toBeInTheDocument();
    expect(screen.getByTestId("step-1")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /next step/i })).toBeEnabled();
  });

  it("moves to step 2 and allows going back", () => {
    validateEmailMock.mockReturnValue({ errorMessage: undefined });

    render(
      <AddUserDialog
        open
        onOpenChange={vi.fn()}
        newUser={baseUser}
        setNewUser={vi.fn()}
        onAddUser={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /next step/i }));

    expect(screen.getByText("Step 2 of 2")).toBeInTheDocument();
    expect(screen.getByText("Office & Role")).toBeInTheDocument();
    expect(screen.getByTestId("step-2")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /complete registration/i })
    ).toBeEnabled();

    fireEvent.click(screen.getByRole("button", { name: /back/i }));
    expect(screen.getByText("Step 1 of 2")).toBeInTheDocument();
  });

  it("disables step actions when required information is missing", () => {
    validateEmailMock.mockReturnValue({ errorMessage: "Invalid email" });

    const { rerender } = render(
      <AddUserDialog
        open
        onOpenChange={vi.fn()}
        newUser={{
          firstName: "",
          lastName: "",
          email: "",
          password: "",
          office: "",
          position: "",
          role: "EVALUATOR",
        }}
        setNewUser={vi.fn()}
        onAddUser={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: /next step/i })).toBeDisabled();

    validateEmailMock.mockReturnValue({ errorMessage: undefined });

    rerender(
      <AddUserDialog
        open
        onOpenChange={vi.fn()}
        newUser={{
          ...baseUser,
          office: "",
          position: "",
        }}
        setNewUser={vi.fn()}
        onAddUser={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /next step/i }));
    expect(
      screen.getByRole("button", { name: /complete registration/i })
    ).toBeDisabled();
  });

  it("calls onAddUser when the final action is clicked", () => {
    validateEmailMock.mockReturnValue({ errorMessage: undefined });
    const onAddUser = vi.fn();

    render(
      <AddUserDialog
        open
        onOpenChange={vi.fn()}
        newUser={baseUser}
        setNewUser={vi.fn()}
        onAddUser={onAddUser}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /next step/i }));
    fireEvent.click(
      screen.getByRole("button", { name: /complete registration/i })
    );

    expect(onAddUser).toHaveBeenCalled();
  });

  it("shows loading state and disables controls while submitting", () => {
    validateEmailMock.mockReturnValue({ errorMessage: undefined });

    render(
      <AddUserDialog
        open
        onOpenChange={vi.fn()}
        newUser={baseUser}
        setNewUser={vi.fn()}
        onAddUser={vi.fn()}
        isSubmitting
      />
    );

    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    expect(screen.getByRole("button", { name: /next step/i })).toBeEnabled();

    fireEvent.click(screen.getByRole("button", { name: /next step/i }));

    expect(screen.getByRole("button", { name: /completing/i })).toBeDisabled();
    expect(screen.getByTestId("loader-icon")).toBeInTheDocument();
  });
});
