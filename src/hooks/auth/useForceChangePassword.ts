"use client";

import { useMutation } from "@tanstack/react-query";
import { forceChangePassword } from "@/services/auth.service";
import { ForceChangePasswordData } from "@/types/auth";

type ForceChangePasswordPayload = ForceChangePasswordData;

type UseForceChangePasswordOptions = {
  onSuccess?: (data: Awaited<ReturnType<typeof forceChangePassword>>) => void;
  onError?: (error: unknown) => void;
};

export function useForceChangePassword(
  options: UseForceChangePasswordOptions = {}
) {
  const { onSuccess, onError } = options;

  return useMutation({
    mutationFn: (payload: ForceChangePasswordPayload) =>
      forceChangePassword(payload),
    onSuccess,
    onError,
  });
}
