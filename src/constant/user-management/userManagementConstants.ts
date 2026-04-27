import type { SignupData } from "@/types/auth/auth.types";
import type { UserStatusFilter } from "@/types/user-management";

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

// User list status filter labels (dropdown + summary)
export const STATUS_FILTER_LABELS: Record<UserStatusFilter, string> = {
  all: "All Status",
  active: "Active",
  deactivated: "Deactivated",
  "pending-verification": "Pending verification",
  unverified: "Expired verification",
};

// Dialog messages
export const USER_MANAGEMENT_MESSAGES = {
  ADD_USER_SUCCESS: (name: string) => `User ${name} added successfully`,
  DELETE_USER_SUCCESS: (name: string) => `${name} removed from system`,
  UPDATE_STATUS_SUCCESS: (name: string) => `${name} status updated`,
  MISSING_REQUIRED_FIELDS: "Please fill in all required fields",
  INVALID_PASSWORD: PASSWORD_VALIDATION_MESSAGE,
  RESEND_TEMP_PASSWORD_SUCCESS: "Temporary password resent successfully",
  RESEND_TEMP_PASSWORD_INVALID_STATUS:
    "Verification can only be resent for users with expired verification.",
  ADMIN_RESET_PASSWORD_SUCCESS:
    "Password reset email sent. User has been logged out of all sessions.",
  ADMIN_RESET_PASSWORD_INVALID_STATUS:
    "Password reset is only available for active or deactivated users.",
} as const;
