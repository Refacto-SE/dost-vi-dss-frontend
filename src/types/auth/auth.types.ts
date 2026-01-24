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
}

export interface AuthResponse {
  access_token: string;
}

export interface UserProfile {
  id: string;
  email: string;
  role: "ADMIN" | "EVALUATOR";
  name: string | null;
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
}

export interface AuthErrorResponse {
  message: string;
  statusCode: number;
  error?: string;
}
