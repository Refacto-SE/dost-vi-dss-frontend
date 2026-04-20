export interface MlServiceHealth {
  status: "healthy" | "degraded" | "unreachable";
  version: string | null;
  uptime: number | null;
}

export interface AdminDashboardData {
  model_accuracy: number | null;
  accuracy_available: boolean;
  ml_service_health: MlServiceHealth;
  pending_retrain_count: number;
  last_retrained_at: string | null;
}
