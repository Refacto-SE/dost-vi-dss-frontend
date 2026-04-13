import { ApiResponse } from "@/types/api";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: "ADMIN" | "EVALUATOR";
  office: string;
  position: string;
}

export interface AuthData {
  access_token: string;
  password_change_required?: boolean;
  user?: UserProfile;
}

export interface ForceChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface UserProfile {
  id: string;
  email: string;
  role: "ADMIN" | "EVALUATOR";
  name: string | null;
  status: "ACTIVE" | "DEACTIVATED" | "PENDING" | "EXPIRED";
  sessionTimeoutMinutes?: number;

  position?: string | null;
  office?: string | null;
  is_first_login?: boolean;
}

export type AuthResponse = ApiResponse<AuthData>;
export type ProfileResponse = ApiResponse<UserProfile>;
