import type { SignupData } from "@/types/auth/auth.types";

// Password validation rules
export const PASSWORD_RULES = {
  MIN_LENGTH: 8,
  MAX_LENGTH: 20,
  MIN_LETTERS: 1,
  MIN_NUMBERS: 1,
} as const;

export const PASSWORD_VALIDATION_MESSAGE =
  "Password must be 8-20 characters with at least one letter and one number.";

export const PASSWORD_VALIDATION_HINTS = [
  "8-20 characters",
  "At least one number",
] as const;

// Initial form state
export const INITIAL_USER_FORM_STATE: SignupData = {
  email: "",
  password: "",
  firstName: "",
  lastName: "",
  role: "EVALUATOR",
  office: "",
  position: "",
};

// Dialog messages
export const USER_MANAGEMENT_MESSAGES = {
  ADD_USER_SUCCESS: (name: string) => `User ${name} added successfully`,
  DELETE_USER_SUCCESS: (name: string) => `${name} removed from system`,
  UPDATE_STATUS_SUCCESS: (name: string) => `${name} status updated`,
  MISSING_REQUIRED_FIELDS: "Please fill in all required fields",
  INVALID_PASSWORD: PASSWORD_VALIDATION_MESSAGE,
  RESEND_TEMP_PASSWORD_SUCCESS: "Temporary password resent successfully",
} as const;
