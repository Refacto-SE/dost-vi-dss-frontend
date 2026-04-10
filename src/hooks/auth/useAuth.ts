"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/auth.context";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/lib/errors";

export function useLogin() {
  const { login } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onSuccess: (requiresPasswordChange) => {
      if (requiresPasswordChange) {
        router.push("/change-password");
        return;
      }

      queryClient.invalidateQueries();
      router.push("/dashboard");
    },
    onError: (error) => {
      console.error("Login error:", getErrorMessage(error));
    },
  });
}

export function useSignup() {
  const { signup } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: signup,
    onSuccess: () => {
      queryClient.invalidateQueries();
      router.push("/dashboard");
    },
    onError: (error) => {
      console.error("Signup error:", getErrorMessage(error));
    },
  });
}

export function useLogout() {
  const { logout } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.clear();
      router.push("/login");
    },
    onError: (error) => {
      console.error("Logout error:", getErrorMessage(error));
      queryClient.clear();
      router.push("/login");
    },
  });
}
