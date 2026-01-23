/**
 * Email validation regex
 * Validates standard email format: user@domain.extension
 */
export const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Password validation regex
 * Minimum 8 characters
 */
export const passwordRegex = /^.{8,}$/;

/**
 * Validate email format
 * @param email - Email to validate
 * @returns true if valid, false otherwise
 */
export function isValidEmail(email: string): boolean {
  if (!email || email.trim() === "") return false;
  return emailRegex.test(email.trim());
}

/**
 * Validate password strength
 * @param password - Password to validate
 * @returns Object with validation result and message
 */
export function validatePassword(password: string): {
  isValid: boolean;
  message: string;
} {
  if (!password || password.trim() === "") {
    return { isValid: false, message: "Password is required." };
  }

  if (password.length < 8) {
    return {
      isValid: false,
      message: "Password must be at least 8 characters long.",
    };
  }

  if (password.length > 128) {
    return {
      isValid: false,
      message: "Password must not exceed 128 characters.",
    };
  }

  return { isValid: true, message: "" };
}

/**
 * Validate email and return error message
 * @param email - Email to validate
 * @returns Error message or empty string if valid
 */
export function getEmailError(email: string): string {
  if (!email || email.trim() === "") {
    return "Email is required.";
  }

  if (!emailRegex.test(email.trim())) {
    return "Please enter a valid email address.";
  }

  return "";
}
