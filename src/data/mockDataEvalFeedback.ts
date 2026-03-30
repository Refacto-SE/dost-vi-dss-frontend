import { ContributingFactor } from "@/types/prediction";

export const mockDataEvalFeedback: ContributingFactor[] = [
  {
    factor: "Technical Viability",
    score: 85,
    category: "Feasibility",
    result: "High",
  },
  {
    factor: "Financial Viability",
    score: 60,
    category: "Finance",
    result: "Medium",
  },
  {
    factor: "Market Potential",
    score: 40,
    category: "Market",
    result: "Low",
  },
  {
    factor: "Management Capability",
    score: 75,
    category: "Organization",
    result: "High",
  },
  {
    factor: "Socio-Economic Impact",
    score: 55,
    category: "Impact",
    result: "Medium",
  },
  {
    factor: "Environmental and Health Impact & Gender Sensitivity",
    score: 30,
    category: "Sustainability",
    result: "Low",
  },
];
