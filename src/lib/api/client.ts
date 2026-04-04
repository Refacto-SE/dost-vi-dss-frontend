import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { API_TIMEOUT } from "@/constant/api";
import {
  TokenGetter,
  RefreshFunction,
  RetryConfig,
  ApiResponse,
} from "@/types/api";
import {
  isAuthEndpoint,
  logRequestError,
  redirectToLogin,
  shouldRetryRequest,
  updateRequestWithToken,
} from "@/utils/api";

let getAccessToken: TokenGetter | null = null;
let refreshTokenFn: RefreshFunction | null = null;
let refreshPromise: Promise<string> | null = null;

export function configureAuth(
  tokenGetter: TokenGetter,
  refreshFn: RefreshFunction
): void {
  getAccessToken = tokenGetter;
  refreshTokenFn = refreshFn;
}

export function setAuthorizationHeader(token: string | null): void {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    return;
  }

  delete api.defaults.headers.common.Authorization;
}

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: API_TIMEOUT,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

async function getRefreshedToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = refreshTokenFn!().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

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

api.interceptors.response.use(
  (response: AxiosResponse) => response,

  async (error: AxiosError<ApiResponse<null>>) => {
    const originalRequest = error.config as RetryConfig | undefined;
    const status = error.response?.status;
    const apiError = error.response?.data;

    if (apiError?.correlationId) {
      console.error(`[API Error] Trace ID: ${apiError.correlationId}`);
    }

    if (error.response && originalRequest) {
      logRequestError(status!, originalRequest.method, originalRequest.url);
    }

    if (
      !shouldRetryRequest(
        status,
        originalRequest,
        refreshTokenFn,
        isAuthEndpoint
      )
    ) {
      return Promise.reject(apiError || error);
    }

    originalRequest!._retry = true;

    try {
      const newAccessToken = await getRefreshedToken();
      updateRequestWithToken(originalRequest!, newAccessToken);
      return api(originalRequest!);
    } catch (refreshError) {
      redirectToLogin();
      return Promise.reject(refreshError);
    }
  }
);
