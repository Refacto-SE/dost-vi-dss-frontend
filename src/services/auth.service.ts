import { AxiosResponse } from "axios";
import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import {
  LoginCredentials,
  SignupData,
  AuthResponse,
  ProfileResponse,
  ForceChangePasswordData,
} from "@/types/auth";

export async function loginUser(
  credentials: LoginCredentials
): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>(
    API_ROUTES.AUTH.LOGIN,
    credentials
  );
  return response.data;
}

export async function signupUser(data: SignupData): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>(API_ROUTES.AUTH.SIGNUP, data);
  return response.data;
}

export async function refreshAccessToken(): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>(API_ROUTES.AUTH.REFRESH);
  return response.data;
}

export async function logoutUser(): Promise<void> {
  await api.post(API_ROUTES.AUTH.LOGOUT);
}

export async function getUserProfile(): Promise<ProfileResponse> {
  const response = await api.get<ProfileResponse>(API_ROUTES.AUTH.PROFILE);
  return response.data;
}

export async function forceChangePassword(
  data: ForceChangePasswordData
): Promise<AxiosResponse<AuthResponse>> {
  const response = await api.patch<AuthResponse>(
    API_ROUTES.USERS.CHANGE_PASSWORD,
    {
      current_password: data.currentPassword,
      new_password: data.newPassword,
    }
  );
  return response;
}
