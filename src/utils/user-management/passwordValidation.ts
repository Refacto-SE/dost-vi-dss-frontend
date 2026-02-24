import { PASSWORD_RULES } from "@/constant/user-management";

/**
 * Validates a password against the required rules
 * @param password - Password to validate
 * @returns Whether the password is valid
 */
export function isPasswordValid(password: string): boolean {
  const trimmedPassword = password.trim();

  return (
    // Check length range
    trimmedPassword.length >= PASSWORD_RULES.MIN_LENGTH &&
    trimmedPassword.length <= PASSWORD_RULES.MAX_LENGTH &&
    // Check contains at least one letter
    /[A-Za-z]/.test(trimmedPassword) &&
    // Check contains at least one number
    /\d/.test(trimmedPassword)
  );
}

/**
 * Get password validation checks for UI feedback
 * @param password - Password to check
 * @returns Object with individual check results
 */
export function getPasswordChecks(password: string) {
  const trimmedPassword = password.trim();

  return {
    isLengthValid:
      trimmedPassword.length >= PASSWORD_RULES.MIN_LENGTH &&
      trimmedPassword.length <= PASSWORD_RULES.MAX_LENGTH,
    hasLetter: /[A-Za-z]/.test(trimmedPassword),
    hasNumber: /\d/.test(trimmedPassword),
  };
}
