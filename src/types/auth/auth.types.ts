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
  user?: UserProfile;
}

export interface UserProfile {
  id: string;
  email: string;
  role: "ADMIN" | "EVALUATOR";
  name: string | null;
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";

  position?: string | null;
  department?: string | null;
}

export type AuthResponse = ApiResponse<AuthData>;
export type ProfileResponse = ApiResponse<UserProfile>;
