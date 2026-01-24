"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  loginUser,
  signupUser,
  logoutUser,
  refreshAccessToken,
  getUserProfile,
} from "@/services/authService";
import { LoginCredentials, SignupData, UserProfile } from "@/types/auth";
import { configureAuth } from "@/lib/api/client";
import { AxiosError } from "axios";

interface AuthContextType {
  user: UserProfile | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  isLoading: boolean;
  ready: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const queryClient = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ["user", "profile"],
    queryFn: getUserProfile,
    enabled: !!accessToken,
    retry: (failureCount, error) => {
      const status = (error as AxiosError)?.response?.status;
      if (status === 401 || status === 403) return false;
      return failureCount < 1;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  const getToken = useCallback(() => accessToken, [accessToken]);

  const handleRefreshToken = useCallback(async (): Promise<string> => {
    try {
      const response = await refreshAccessToken();
      setAccessToken(response.access_token);
      queryClient.invalidateQueries({ queryKey: ["user", "profile"] });
      return response.access_token;
    } catch (error) {
      setAccessToken(null);
      queryClient.removeQueries({ queryKey: ["user", "profile"] });
      throw error;
    }
  }, [queryClient]);

  useEffect(() => {
    configureAuth(getToken, handleRefreshToken);
  }, [getToken, handleRefreshToken]);

  // Bootstrap session on first load using refresh token cookie
  useEffect(() => {
    let isActive = true;

    const bootstrapSession = async () => {
      try {
        const response = await refreshAccessToken();
        if (!isActive) return;
        setAccessToken(response.access_token);
      } catch (error) {
        if (!isActive) return;
        setAccessToken(null);
        queryClient.removeQueries({ queryKey: ["user", "profile"] });
      } finally {
        if (isActive) setReady(true);
      }
    };

    bootstrapSession();

    return () => {
      isActive = false;
    };
  }, [queryClient]);

  const login = useCallback(
    async (credentials: LoginCredentials): Promise<void> => {
      const response = await loginUser(credentials);
      setAccessToken(response.access_token);
    },
    []
  );

  const signup = useCallback(async (data: SignupData): Promise<void> => {
    const response = await signupUser(data);
    setAccessToken(response.access_token);
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setAccessToken(null);
      queryClient.clear();
    }
  }, [queryClient]);

  const contextValue = useMemo(() => {
    const isAuthenticated = !!accessToken && profileQuery.isSuccess;
    const isLoading =
      !!accessToken && (profileQuery.isLoading || profileQuery.isFetching);
    const isReady = ready && (!accessToken || profileQuery.isFetched);

    return {
      user: profileQuery.data ?? null,
      login,
      signup,
      logout,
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
  ]);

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
