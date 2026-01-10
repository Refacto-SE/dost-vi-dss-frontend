import { Project } from "@/types/project-database";

export const mockProjectsData: Project[] = [
  {
    id: 1,
    title: "Smart Irrigation System",
    company: "AgroTech Solutions Inc.",
    sector: "Agriculture",
    status: "Predicted Successful",
    successRate: 85,
    lastUpdated: "2024-01-15",
    budget: "₱2,500,000",
    classification: "ongoing",
  },
  // Add more mock projects as needed
  // {
  //   id: 2,
  //   title: "Mobile Health Monitoring",
  //   company: "HealthTech Innovations",
  //   sector: "Healthcare",
  //   status: "At Risk",
  //   successRate: 45,
  //   lastUpdated: "2024-01-14",
  //   budget: "₱1,800,000",
  //   classification: "ongoing",
  // },
];
