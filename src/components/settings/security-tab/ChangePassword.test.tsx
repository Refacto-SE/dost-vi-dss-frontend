/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChangePassword } from "./ChangePassword";
import { PasswordData } from "@/types/settings";

describe("ChangePassword", () => {
  const basePasswordData: PasswordData = {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  };

  function setup(
    overrides: Partial<PasswordData> = {},
    handleChangePassword = vi.fn()
  ) {
    const passwordData = { ...basePasswordData, ...overrides };
    const setPasswordData = vi.fn();
    render(
      <ChangePassword
        passwordData={passwordData}
        setPasswordData={setPasswordData}
        handleChangePassword={handleChangePassword}
        isPending={false}
      />
    );
    return { setPasswordData, handleChangePassword };
  }

  it("shows validation errors when fields are empty on submit", async () => {
    const user = userEvent.setup();
    setup();

    await user.click(screen.getByRole("button", { name: /Change Password/i }));

    expect(
      await screen.findByText(/Current password is required/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/New password is required/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/Please confirm your new password/i)
    ).toBeInTheDocument();
  });

  it("shows error if new password is too short", async () => {
    const user = userEvent.setup();
    setup({
      currentPassword: "oldpass",
      newPassword: "short",
      confirmPassword: "short",
    });

    await user.click(screen.getByRole("button", { name: /Change Password/i }));

    expect(
      await screen.findByText(/Password must be at least 8 characters/i)
    ).toBeInTheDocument();
  });

  it("shows error if new password lacks required character types", async () => {
    const user = userEvent.setup();
    setup({
      currentPassword: "oldpass",
      newPassword: "alllowercase123",
      confirmPassword: "alllowercase123",
    });

    await user.click(screen.getByRole("button", { name: /Change Password/i }));

    expect(
      await screen.findByText(
        /Password must include uppercase, lowercase, number, and special character/i
      )
    ).toBeInTheDocument();
  });

  it("shows error if confirm password does not match", async () => {
    const user = userEvent.setup();
    setup({
      currentPassword: "oldpass",
      newPassword: "ValidPass1!",
      confirmPassword: "Mismatch1!",
    });

    await user.click(screen.getByRole("button", { name: /Change Password/i }));

    expect(
      await screen.findByText(/Passwords do not match/i)
    ).toBeInTheDocument();
  });

  it("calls handleChangePassword when all inputs are valid", async () => {
    const user = userEvent.setup();
    const handleChangePassword = vi.fn();
    setup(
      {
        currentPassword: "oldpass",
        newPassword: "ValidPass1!",
        confirmPassword: "ValidPass1!",
      },
      handleChangePassword
    );

    await user.click(screen.getByRole("button", { name: /Change Password/i }));

    expect(handleChangePassword).toHaveBeenCalledWith(
      {
        currentPassword: "oldpass",
        newPassword: "ValidPass1!",
        confirmPassword: "ValidPass1!",
      },
      expect.any(Function)
    );
  });
});
