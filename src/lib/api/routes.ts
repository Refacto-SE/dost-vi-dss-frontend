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
  },
  EVALUATION: {
    EVALUATE: "/evaluate",
    GET_EVALUATION: (projectId: string) => `/evaluation/${projectId}`,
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
    SEARCH: "/projects/search",
    UPDATE_STATUS: (id: string) => `/projects/${id}/status`,
    LIST_MINIMAL: "/projects?view=minimal",
  },
  USERS: {
    LIST_ALL_ADMIN: "/users/admin/all",
    UPDATE_PROFILE: "/users/change-profile-info",
    CHANGE_PASSWORD: "/users/change-password",
  },
} as const;
