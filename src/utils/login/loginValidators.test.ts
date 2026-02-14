import { describe, expect, it } from "vitest";
import {
  getEmailError,
  isValidEmail,
  validatePassword,
} from "./loginValidators";

describe("loginValidators", () => {
  it("validates email format correctly", () => {
    expect(isValidEmail("evaluator@agency.gov.ph")).toBe(true);
    expect(isValidEmail("not-an-email")).toBe(false);
    expect(isValidEmail("")).toBe(false);
  });

  it("returns explicit email error messages", () => {
    expect(getEmailError("")).toBe("Email is required.");
    expect(getEmailError("invalid")).toBe(
      "Please enter a valid email address."
    );
    expect(getEmailError("admin@dost.gov.ph")).toBe("");
  });

  it("validates password length boundaries", () => {
    expect(validatePassword("")).toEqual({
      isValid: false,
      message: "Password is required.",
    });
    expect(validatePassword("short")).toEqual({
      isValid: false,
      message: "Password must be at least 8 characters long.",
    });
    expect(validatePassword("x".repeat(129))).toEqual({
      isValid: false,
      message: "Password must not exceed 128 characters.",
    });
    expect(validatePassword("StrongPass123")).toEqual({
      isValid: true,
      message: "",
    });
  });
});
