/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { SignupData } from "@/types/auth/auth.types";

const toTitleCaseMock = vi.fn((value: string) =>
  value
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ")
);
const validateEmailMock = vi.fn();

vi.mock("@/utils/user-management", () => ({
  toTitleCase: (value: string) => toTitleCaseMock(value),
  validateEmail: (email: string) => validateEmailMock(email),
}));

vi.mock("@/components/ui/input", () => ({
  Input: ({
    id,
    value,
    onChange,
    placeholder,
    className,
  }: {
    id?: string;
    value?: string;
    onChange?: (event: { target: { value: string } }) => void;
    placeholder?: string;
    className?: string;
  }) => (
    <input
      aria-label={id}
      id={id}
      value={value}
      placeholder={placeholder}
      className={className}
      onChange={(event) =>
        onChange?.({ target: { value: event.target.value } })
      }
    />
  ),
}));

vi.mock("@/components/ui/label", () => ({
  Label: ({
    children,
    htmlFor,
  }: {
    children: React.ReactNode;
    htmlFor?: string;
  }) => <label htmlFor={htmlFor}>{children}</label>,
}));

vi.mock("@/components/ui/select", () => ({
  Select: ({
    children,
    value,
  }: {
    children: React.ReactNode;
    value?: string;
  }) => <div data-value={value}>{children}</div>,
  SelectContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SelectItem: ({
    children,
    value,
  }: {
    children: React.ReactNode;
    value: string;
  }) => <div data-testid={`option-${value}`}>{children}</div>,
  SelectTrigger: ({
    children,
    id,
  }: {
    children: React.ReactNode;
    id?: string;
  }) => <button aria-label={id}>{children}</button>,
  SelectValue: ({ placeholder }: { placeholder?: string }) => (
    <span>{placeholder}</span>
  ),
}));

import { Step1PersonalInfo, Step2OfficeRole } from "./add-user-dialog-steps";

describe("add-user-dialog-steps", () => {
  const emptyUser: SignupData = {
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    role: "EVALUATOR",
    office: "",
    position: "",
  };

  it("updates first name, last name, and email on step 1", () => {
    validateEmailMock.mockReturnValue({ errorMessage: undefined });
    const setNewUser = vi.fn();

    render(<Step1PersonalInfo newUser={emptyUser} setNewUser={setNewUser} />);

    fireEvent.change(screen.getByLabelText("firstName"), {
      target: { value: "ada" },
    });
    fireEvent.change(screen.getByLabelText("lastName"), {
      target: { value: "lovelace" },
    });
    fireEvent.change(screen.getByLabelText("email"), {
      target: { value: "ada@example.com" },
    });

    expect(setNewUser).toHaveBeenNthCalledWith(1, {
      ...emptyUser,
      firstName: "Ada",
    });
    expect(setNewUser).toHaveBeenNthCalledWith(2, {
      ...emptyUser,
      lastName: "Lovelace",
    });
    expect(setNewUser).toHaveBeenNthCalledWith(3, {
      ...emptyUser,
      email: "ada@example.com",
    });
  });

  it("shows an email validation message when the email is invalid", () => {
    validateEmailMock.mockReturnValue({
      errorMessage: "Invalid email address",
    });

    render(<Step1PersonalInfo newUser={emptyUser} setNewUser={vi.fn()} />);

    fireEvent.change(screen.getByLabelText("email"), {
      target: { value: "bad-email" },
    });

    expect(screen.getByText("Invalid email address")).toBeInTheDocument();
  });

  it("updates office and position on step 2", () => {
    const setNewUser = vi.fn();

    render(<Step2OfficeRole newUser={emptyUser} setNewUser={setNewUser} />);

    fireEvent.change(screen.getByLabelText("office"), {
      target: { value: "Regional Office" },
    });
    fireEvent.change(screen.getByLabelText("position"), {
      target: { value: "Regional Director" },
    });

    expect(setNewUser).toHaveBeenNthCalledWith(1, {
      ...emptyUser,
      office: "Regional Office",
    });
    expect(setNewUser).toHaveBeenNthCalledWith(2, {
      ...emptyUser,
      position: "Regional Director",
    });
  });

  it("shows the available user role choices", () => {
    render(
      <Step2OfficeRole
        newUser={{ ...emptyUser, role: "ADMIN" }}
        setNewUser={vi.fn()}
      />
    );

    expect(screen.getByTestId("option-EVALUATOR")).toHaveTextContent(
      "Evaluator"
    );
    expect(screen.getByTestId("option-ADMIN")).toHaveTextContent(
      "Administrator"
    );
  });
});
