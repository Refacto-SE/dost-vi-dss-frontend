export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "evaluator";
  status: "active" | "inactive";
  evaluations: number;
  lastActive: string;
  office?: string;
  position?: string;
}
