import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

type TokenGetter = () => string | null;
type RefreshFunction = () => Promise<string>;

let getAccessToken: TokenGetter | null = null;
let refreshTokenFn: RefreshFunction | null = null;

export function configureAuth(
  tokenGetter: TokenGetter,
  refreshFn: RefreshFunction
): void {
  getAccessToken = tokenGetter;
  refreshTokenFn = refreshFn;
}

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken?.();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryConfig;
    const status = error.response?.status;

    if (error.response) {
      console.error(
        `HTTP ${status}: ${originalRequest?.method?.toUpperCase()} ${originalRequest?.url}`
      );
    }

    if (
      status === 401 &&
      !originalRequest?._retry &&
      refreshTokenFn &&
      originalRequest
    ) {
      originalRequest._retry = true;

      try {
        const newAccessToken = await refreshTokenFn();
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        }
        return api(originalRequest);
      } catch (refreshError) {
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
