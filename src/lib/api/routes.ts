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
    EVALUATED_PROJECTS: "/analytics/evaluated-projects",
    RECOMMENDATIONS: (projectId: string) =>
      `/analytics/recommendations/${projectId}`,
  },
  EVALUATION: {
    TRIGGER: (projectId: string) => `/projects/${projectId}/evaluate`,
    GET_PROJECT: (projectId: string) => `/projects/${projectId}/evaluation`,
    SUBMIT_FEEDBACK: (projectId: string) =>
      `/projects/${projectId}/evaluation/feedback`,
    GET_HISTORY: (projectId: string) => `/projects/${projectId}/evaluations`,
  },
  FILES: {
    UPLOAD: (projectId: string) => `/projects/${projectId}/files`,
    LIST: (projectId: string) => `/projects/${projectId}/files`,
    DELETE: (projectId: string, fileId: string) =>
      `/projects/${projectId}/files/${fileId}`,
    CHECK_STATUS: (projectId: string) => `/projects/${projectId}/files/status`,
  },
  HEALTH: {
    MAIN: "/health",
    ML_SERVICE: "/health/ml-service",
  },
  PROJECT: {
    CREATE: "/projects",
    LIST: "/projects",
    SEARCH: "/projects/search",
    BY_ID: (id: string) => `/projects/${id}`,
    UPDATE: (id: string) => `/projects/${id}`,
    DELETE: (id: string) => `/projects/${id}`,
    GET_FILE_METADATA: (id: string, documentType: string) =>
      `/projects/${id}/files/${documentType}`,
    CHECK_FILES_STATUS: (id: string) => `/projects/${id}/files/status`,
    ASSIGN_SECTIONS: (id: string) => `/projects/${id}/sections`,
    UPDATE_STATUS: (id: string) => `/projects/${id}/status`,
  },
  USERS: {
    LIST_ALL_ADMIN: "/users/admin/all",
  },
} as const;
