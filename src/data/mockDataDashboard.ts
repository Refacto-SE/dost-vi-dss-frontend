import { DashboardData, StatsData } from "@/types/dashboard";

const successRateData = [
  { month: "Jan", rate: 75 },
  { month: "Feb", rate: 78 },
  { month: "Mar", rate: 82 },
  { month: "Apr", rate: 79 },
  { month: "May", rate: 85 },
  { month: "Jun", rate: 88 },
];

const factorsData = [
  { factor: "Technical Viability", impact: 89 },
  { factor: "Market Potential", impact: 78 },
  { factor: "Financial Viability", impact: 92 },
  { factor: "Management Capability", impact: 82 },
  { factor: "Socio-Economic Impact", impact: 85 },
  {
    factor: "Environmental and Health Impact & Gender Sensitivity",
    impact: 88,
  },
];

const recentEvaluations = [
  {
    id: 1,
    title: "Smart Irrigation System",
    company: "AgroTech Solutions Inc.",
    status: "successful",
    score: 88,
    date: "2024-10-07",
  },
  {
    id: 2,
    title: "IoT Manufacturing Platform",
    company: "TechManufacturing Corp.",
    status: "at-risk",
    score: 62,
    date: "2024-10-06",
  },
  {
    id: 3,
    title: "Digital Health Records",
    company: "HealthTech Innovations",
    status: "successful",
    score: 91,
    date: "2024-10-05",
  },
  {
    id: 4,
    title: "Automated Packaging Line",
    company: "PackageTech Ltd.",
    status: "pending",
    score: null,
    date: "2024-10-04",
  },
];

const statsData: StatsData = {
  successRate: 88,
  totalProjects: 247,
  evaluatedProjects: 247,
  successfulProjects: 217,
};

export const mockDashboardData: DashboardData = {
  evaluation: recentEvaluations.map((e) => ({
    id: String(e.id),
    title: e.title,
    proponent: {
      id: String(e.id),
      name: e.company,
      address: "",
      email: "",
      contact_number: "",
    },
    status:
      e.status === "successful"
        ? "Successful"
        : e.status === "at-risk"
          ? "At Risk"
          : "Pending",
    overall_success_score: e.score ?? 0,
    evaluation_date: e.date,
  })),
  successRate: successRateData.map((s) => ({
    month: s.month,
    rate: s.rate,
  })),
  topFactors: factorsData.map((f) => ({
    factor: f.factor,
    impact: f.impact,
  })),
  statsData: {
    successRate: statsData.successRate,
    totalProjects: statsData.totalProjects,
    evaluatedProjects: 0,
    successfulProjects: 0,
  },
};
