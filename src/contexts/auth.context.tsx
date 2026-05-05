"use client";

import {
  createContext,
  useContext,
  useState,
  useRef,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import {
  loginUser,
  signupUser,
  logoutUser,
  refreshAccessToken,
  getUserProfile,
} from "@/services/auth.service";
import {
  LoginCredentials,
  SignupData,
  UserProfile,
  ProfileResponse,
} from "@/types/auth";
import { configureAuth, setAuthorizationHeader } from "@/lib/api/client";
import { useProjectSelection } from "@/stores";
import {
  SESSION_TIMEOUT_FALLBACK_MINUTES,
  SESSION_TIMEOUT_STORAGE_KEY,
  SESSION_TIMEOUT_UPDATED_EVENT,
} from "@/utils/session/sessionTimeout.helpers";

interface AuthContextType {
  user: UserProfile | null;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => Promise<void>;
  setAccessToken: (token: string | null) => void;
  isAuthenticated: boolean;
  isLoading: boolean;
  ready: boolean;
  requiresPasswordChange: boolean;
  setRequiresPasswordChange: (value: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const AUTH_REQUIRES_PASSWORD_CHANGE_KEY = "requiresPasswordChange";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accessToken, setAccessTokenState] = useState<string | null>(null);
  const [requiresPasswordChange, setRequiresPasswordChangeState] =
    useState(false);
  const tokenRef = useRef<string | null>(null);
  const [ready, setReady] = useState(false);
  const queryClient = useQueryClient();

  const setRequiresPasswordChange = useCallback((value: boolean) => {
    setRequiresPasswordChangeState(value);
    if (typeof window === "undefined") return;

    localStorage.setItem(AUTH_REQUIRES_PASSWORD_CHANGE_KEY, String(value));
  }, []);

  // Synchronously updates the ref (so the Axios request interceptor sees the
  // latest token immediately) and schedules the React state update for re-renders.
  const setToken = useCallback((token: string | null) => {
    tokenRef.current = token;
    setAccessTokenState(token);
    setAuthorizationHeader(token);
  }, []);

  const profileQuery = useQuery<ProfileResponse, AxiosError>({
    queryKey: ["user", "profile"],
    queryFn: getUserProfile,
    enabled: !!accessToken,
    retry: (failureCount, error) => {
      const status = error.response?.status;
      if (status === 401 || status === 403) return false;
      return failureCount < 1;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  // Reads from the ref so the Axios request interceptor always gets the latest
  // token even before React has re-rendered with a new accessToken state value.
  const getToken = useCallback(() => tokenRef.current, []);

  const handleRefreshToken = useCallback(async (): Promise<string> => {
    try {
      const response = await refreshAccessToken();

      const token = response.data.access_token;
      setToken(token);
      queryClient.invalidateQueries({ queryKey: ["user", "profile"] });
      return token;
    } catch (error) {
      setToken(null);
      queryClient.removeQueries({ queryKey: ["user", "profile"] });
      throw error;
    }
  }, [queryClient, setToken]);

  useEffect(() => {
    configureAuth(getToken, handleRefreshToken);
  }, [getToken, handleRefreshToken]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const storedValue = localStorage.getItem(AUTH_REQUIRES_PASSWORD_CHANGE_KEY);
    setRequiresPasswordChangeState(storedValue === "true");
  }, []);

  useEffect(() => {
    let isActive = true;

    const bootstrapSession = async () => {
      try {
        const response = await refreshAccessToken();
        if (!isActive) return;

        setToken(response.data.access_token);
      } catch {
        if (!isActive) return;
        setToken(null);
        queryClient.removeQueries({ queryKey: ["user", "profile"] });
      } finally {
        if (isActive) setReady(true);
      }
    };

    bootstrapSession();

    return () => {
      isActive = false;
    };
  }, [queryClient, setToken]);

  const login = useCallback(
    async (credentials: LoginCredentials): Promise<boolean> => {
      const response = await loginUser(credentials);
      const nextRequiresPasswordChange =
        response.data.password_change_required ?? false;

      setToken(response.data.access_token);
      setRequiresPasswordChange(nextRequiresPasswordChange);

      return nextRequiresPasswordChange;
    },
    [setRequiresPasswordChange, setToken]
  );

  const signup = useCallback(
    async (data: SignupData): Promise<void> => {
      const response = await signupUser(data);

      setToken(response.data.access_token);
    },
    [setToken]
  );

  const logout = useCallback(async (): Promise<void> => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setToken(null);
      setRequiresPasswordChange(false);
      useProjectSelection.getState().clearSelection();
      queryClient.clear();
    }
  }, [queryClient, setRequiresPasswordChange, setToken]);

  const contextValue = useMemo(() => {
    const userData = profileQuery.data?.data ?? null;

    const isAuthenticated =
      !!accessToken && profileQuery.isSuccess && !!userData;
    const isLoading =
      !!accessToken && (profileQuery.isLoading || profileQuery.isFetching);
    const isReady = ready && (!accessToken || profileQuery.isFetched);

    return {
      user: userData,
      login,
      signup,
      logout,
      setAccessToken: setToken,
      requiresPasswordChange,
      setRequiresPasswordChange,
      isAuthenticated,
      isLoading,
      ready: isReady,
    };
  }, [
    accessToken,
    profileQuery.isSuccess,
    profileQuery.isLoading,
    profileQuery.isFetching,
    profileQuery.isFetched,
    profileQuery.data,
    ready,
    login,
    signup,
    logout,
    setToken,
    requiresPasswordChange,
    setRequiresPasswordChange,
  ]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!contextValue.user) {
      localStorage.removeItem(SESSION_TIMEOUT_STORAGE_KEY);
      window.dispatchEvent(new Event(SESSION_TIMEOUT_UPDATED_EVENT));
      return;
    }

    localStorage.setItem(
      SESSION_TIMEOUT_STORAGE_KEY,
      String(
        contextValue.user.sessionTimeoutMinutes ??
          SESSION_TIMEOUT_FALLBACK_MINUTES
      )
    );
    window.dispatchEvent(new Event(SESSION_TIMEOUT_UPDATED_EVENT));
  }, [contextValue.user]);

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
