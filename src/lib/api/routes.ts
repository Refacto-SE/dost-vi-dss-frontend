export const API_ROUTES = {
  AUTH: {
    LOGIN: "/auth/login",
    SIGNUP: "/auth/signup",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
    PROFILE: "/auth/profile",
  },
  ANALYTICS: {
    DASHBOARD: "/analytics/dashboard",
    ADMIN_DASHBOARD: "/analytics/admin-dashboard",
  },
  EVALUATION: {
    EVALUATE: "/evaluate",
    GET_EVALUATION: (projectId: string) => `/evaluation/${projectId}`,
  },
  FEEDBACK: {
    SUBMIT: (projectId: string) => `/evaluation/${projectId}/feedback`,
  },
  RECOMMENDATION: {
    UPDATE: (id: string) => `/recommendations/${id}`,
    REPLACE_ACTION_ITEMS: (id: string) => `/recommendations/${id}/action-items`,
  },
  FILES: {
    UPLOAD_FILES: "/files/upload",
  },
  HEALTH: {
    MAIN: "/health",
    ML_SERVICE: "/health/ml-service",
  },
  PROJECT: {
    CREATE: "/projects",
    LIST: "/projects",
    STATUS_COUNTS: "/projects/status-counts",
    UPDATE_STATUS: (id: string) => `/projects/${id}/status`,
    UPDATE_SUMMARY: (id: string) => `/projects/${id}/summary`,
    DELETE: (id: string) => `/projects/${id}`,
    LIST_MINIMAL: "/projects?view=minimal",
    EXPORT: (id: string) => `/projects/export/${id}`,
    EXPORT_ALL: "/projects/export",
  },
  USERS: {
    UPDATE_PROFILE: "/users/change-profile-info",
    CHANGE_PASSWORD: "/users/change-password",
    LIST_ALL_ADMIN: "/users/all",
    CREATE_NEW: "/users/new",
    UPDATE_STATUS: (userId: string) => `/users/${userId}/status`,
    DELETE: (userId: string) => `/users/${userId}/delete`,
    SUMMARY: "/users/summary",
    COMPLETE_TOUR: "/users/complete-tour",
    RESEND_TEMP_PASSWORD: (userId: string) =>
      `/users/${userId}/resend-temp-password`,
    ADMIN_RESET_PASSWORD: (userId: string) => `/users/${userId}/reset-password`,
  },
  SYSTEM_CONFIG: {
    GET: "/system-config",
    UPDATE_SESSION_TIMEOUT: "/system-config/session-timeout",
    UPDATE_THRESHOLDS: "/system-config/thresholds",
  },
} as const;
