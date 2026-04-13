"use client";

import { useAuth } from "@/contexts/auth.context";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  SESSION_TIMEOUT_FALLBACK_MINUTES,
  SESSION_TIMEOUT_STORAGE_KEY,
  SESSION_TIMEOUT_UPDATED_EVENT,
  toSessionTimeoutMs,
} from "@/utils/session/sessionTimeout.helpers";

const SESSION_CHANNEL_NAME = "session-timeout-sync";
const LOGOUT_AFTER_MODAL_MS = 3_000;

type SessionEvent = "activity" | "logout";

function isAuthRoute(pathname: string): boolean {
  return pathname.startsWith("/login") || pathname.startsWith("/signup");
}

function parseTimeoutMinutes(value: string | null): number {
  const parsed = value ? Number(value) : Number.NaN;
  return Number.isFinite(parsed) && parsed >= 1
    ? parsed
    : SESSION_TIMEOUT_FALLBACK_MINUTES;
}

export function SessionTimeoutGuard() {
  const pathname = usePathname();
  const { isAuthenticated, logout, ready } = useAuth();

  const warningTimerRef = useRef<number | null>(null);
  const logoutTimerRef = useRef<number | null>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const isLoggingOutRef = useRef(false);
  const lastActivitySyncRef = useRef(0);
  const showWarningRef = useRef(false);

  const [showWarning, setShowWarning] = useState(false);
  const [sessionTimeoutMinutes, setSessionTimeoutMinutes] = useState(
    SESSION_TIMEOUT_FALLBACK_MINUTES
  );

  useEffect(() => {
    showWarningRef.current = showWarning;
  }, [showWarning]);

  const sessionTimeoutMs = useMemo(
    () => toSessionTimeoutMs(sessionTimeoutMinutes),
    [sessionTimeoutMinutes]
  );

  const clearTimers = useCallback(() => {
    if (warningTimerRef.current !== null) {
      window.clearTimeout(warningTimerRef.current);
      warningTimerRef.current = null;
    }

    if (logoutTimerRef.current !== null) {
      window.clearTimeout(logoutTimerRef.current);
      logoutTimerRef.current = null;
    }
  }, []);

  const broadcast = useCallback((event: SessionEvent) => {
    channelRef.current?.postMessage({ event });
    if (typeof window !== "undefined") {
      localStorage.setItem("session:event", `${event}:${Date.now()}`);
    }
  }, []);

  const executeLogout = useCallback(
    async (shouldBroadcast = true) => {
      if (isLoggingOutRef.current) return;
      isLoggingOutRef.current = true;

      clearTimers();
      setShowWarning(false);
      if (shouldBroadcast) {
        broadcast("logout");
      }

      try {
        await logout();
      } finally {
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
      }
    },
    [broadcast, clearTimers, logout]
  );

  const scheduleSessionTimers = useCallback(() => {
    clearTimers();

    warningTimerRef.current = window.setTimeout(() => {
      setShowWarning(true);
      logoutTimerRef.current = window.setTimeout(() => {
        void executeLogout();
      }, LOGOUT_AFTER_MODAL_MS);
    }, sessionTimeoutMs);
  }, [clearTimers, executeLogout, sessionTimeoutMs]);

  const handleActivity = useCallback(() => {
    if (showWarningRef.current || isLoggingOutRef.current) {
      return;
    }

    setShowWarning(false);
    scheduleSessionTimers();
    const now = Date.now();
    if (now - lastActivitySyncRef.current > 1_000) {
      lastActivitySyncRef.current = now;
      broadcast("activity");
    }
  }, [broadcast, scheduleSessionTimers]);

  useEffect(() => {
    const canSchedule = () =>
      ready && isAuthenticated && !isAuthRoute(pathname);

    const updateFromStorage = () => {
      const next = parseTimeoutMinutes(
        localStorage.getItem(SESSION_TIMEOUT_STORAGE_KEY)
      );
      setSessionTimeoutMinutes(next);
    };

    updateFromStorage();

    const onTimeoutUpdate = () => {
      updateFromStorage();
      setShowWarning(false);
      if (canSchedule()) {
        scheduleSessionTimers();
      }
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key === SESSION_TIMEOUT_STORAGE_KEY) {
        updateFromStorage();
        if (canSchedule()) {
          scheduleSessionTimers();
        }
        return;
      }

      if (!event.key || event.key !== "session:event" || !event.newValue) {
        return;
      }

      if (event.newValue.startsWith("activity:")) {
        if (canSchedule()) {
          setShowWarning(false);
          scheduleSessionTimers();
        }
        return;
      }

      if (event.newValue.startsWith("logout:")) {
        void executeLogout(false);
      }
    };

    window.addEventListener(SESSION_TIMEOUT_UPDATED_EVENT, onTimeoutUpdate);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(
        SESSION_TIMEOUT_UPDATED_EVENT,
        onTimeoutUpdate
      );
      window.removeEventListener("storage", onStorage);
    };
  }, [executeLogout, isAuthenticated, pathname, ready, scheduleSessionTimers]);

  useEffect(() => {
    if (typeof window === "undefined" || !ready || !isAuthenticated) {
      clearTimers();
      setShowWarning(false);
      return;
    }

    if (isAuthRoute(pathname)) {
      clearTimers();
      setShowWarning(false);
      return;
    }

    const activityEvents: Array<keyof WindowEventMap> = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];

    const listener = () => handleActivity();

    activityEvents.forEach((eventName) => {
      window.addEventListener(eventName, listener, { passive: true });
    });

    scheduleSessionTimers();

    return () => {
      activityEvents.forEach((eventName) => {
        window.removeEventListener(eventName, listener);
      });
      clearTimers();
    };
  }, [
    clearTimers,
    handleActivity,
    isAuthenticated,
    pathname,
    ready,
    scheduleSessionTimers,
  ]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const canSchedule = () =>
      ready && isAuthenticated && !isAuthRoute(pathname);

    const channel = new BroadcastChannel(SESSION_CHANNEL_NAME);
    channelRef.current = channel;

    channel.onmessage = (event) => {
      const incoming = event.data?.event as SessionEvent | undefined;

      if (incoming === "activity") {
        if (canSchedule()) {
          setShowWarning(false);
          scheduleSessionTimers();
        }
        return;
      }

      if (incoming === "logout") {
        void executeLogout(false);
      }
    };

    return () => {
      channel.close();
      channelRef.current = null;
    };
  }, [executeLogout, isAuthenticated, pathname, ready, scheduleSessionTimers]);

  return (
    <AlertDialog open={showWarning}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Session Timeout</AlertDialogTitle>
          <AlertDialogDescription>
            You are being logged out due to inactivity.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction disabled>Logging out...</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
