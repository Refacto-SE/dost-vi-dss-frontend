import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import { AxiosResponse } from "axios";
import {
  LoginCredentials,
  SignupData,
  AuthResponse,
  UserProfile,
} from "@/types/auth";

export async function loginUser(
  credentials: LoginCredentials
): Promise<AuthResponse> {
  const response: AxiosResponse<AuthResponse> = await api.post(
    API_ROUTES.AUTH.LOGIN,
    credentials
  );
  return response.data;
}

export async function signupUser(data: SignupData): Promise<AuthResponse> {
  const response: AxiosResponse<AuthResponse> = await api.post(
    API_ROUTES.AUTH.SIGNUP,
    data
  );
  return response.data;
}

export async function refreshAccessToken(): Promise<AuthResponse> {
  const response: AxiosResponse<AuthResponse> = await api.post(
    API_ROUTES.AUTH.REFRESH
  );
  return response.data;
}

export async function logoutUser(): Promise<void> {
  await api.post(API_ROUTES.AUTH.LOGOUT);
}

export async function getUserProfile(): Promise<UserProfile> {
  const response: AxiosResponse<UserProfile> = await api.get(
    API_ROUTES.AUTH.PROFILE
  );
  return response.data;
}
