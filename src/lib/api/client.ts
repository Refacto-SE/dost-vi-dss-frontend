import axios from "axios";
import { getAccessToken } from "./token";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor - attach access token to every request
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - log HTTP errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Log HTTP errors (401, 403, etc.)
    if (error.response) {
      const { status, statusText, config } = error.response;
      console.error(`HTTP Error ${status} (${statusText}):`, {
        url: config?.url,
        method: config?.method?.toUpperCase(),
        status,
        statusText,
      });
    } else if (error.request) {
      console.error("Network Error: No response received", error.message);
    } else {
      console.error("Request Error:", error.message);
    }

    return Promise.reject(error);
  }
);
