import { DollarSign, BarChart3, Users, TrendingUp } from "lucide-react";
import { ProjectProposal } from "@/types/prediction";
import {
  AIAnalysisSummary,
  ContributingFactor,
  KeyMetrics,
} from "@/types/prediction";

interface ProjectData {
  keyMetrics: KeyMetrics[];
  contributingFactors: ContributingFactor[];
}

//Test Data
export const project: ProjectProposal[] = [
  {
    id: "1",
    title: "Smart Irrigation System for Sustainable Agriculture",
    proponent: "AgroTech Solutions Inc.",
    sector: "Agriculture",
    budget: "₱2,500,000",
    submissionDate: "2024-10-08",
    status: "Likely Successful",
    successRate: 88,
    confidence: 92,
    analysisDate: "2024-10-08",
  },
  {
    id: "2",
    title: "Community Solar Microgrid Initiative",
    proponent: "SunPower Cooperative",
    sector: "Energy",
    budget: "₱4,200,000",
    submissionDate: "2024-09-15",
    status: "Moderate Risk",
    successRate: 62,
    confidence: 68,
    analysisDate: "2024-09-20",
  },
  {
    id: "3",
    title: "Blockchain-Based Logistics Tracking",
    proponent: "ChainLink Logistics Corp.",
    sector: "Technology",
    budget: "₱6,800,000",
    submissionDate: "2024-08-01",
    status: "At Risk",
    successRate: 28,
    confidence: 35,
    analysisDate: "2024-08-05",
  },
];

export const getProjectData = (selectedProject: {
  id: string;
}): ProjectData => {
  if (selectedProject.id === "3") {
    return {
      keyMetrics: [
        {
          label: "Financial Score",
          value: 18,
          icon: DollarSign,
          color: "text-destructive",
          bgColor: "bg-destructive/10",
        },
        {
          label: "Technical Score",
          value: 32,
          icon: BarChart3,
          color: "text-destructive",
          bgColor: "bg-destructive/10",
        },
        {
          label: "Team Score",
          value: 25,
          icon: Users,
          color: "text-destructive",
          bgColor: "bg-destructive/10",
        },
        {
          label: "Market Score",
          value: 15,
          icon: TrendingUp,
          color: "text-destructive",
          bgColor: "bg-destructive/10",
        },
      ],
      contributingFactors: [
        { factor: "Technical Viability", success_label: "Low" },
        { factor: "Market Potential", success_label: "Low" },
        { factor: "Financial Viability", success_label: "Low" },
        { factor: "Management Capability", success_label: "Low" },
        { factor: "Socio-Economic Impact", success_label: "Low" },
        {
          factor: "Environmental and Health Impact & Gender Sensitivity",
          success_label: "Low",
        },
      ],
    };
  } else if (selectedProject.id === "2") {
    return {
      keyMetrics: [
        {
          label: "Financial Score",
          value: 75,
          icon: DollarSign,
          color: "text-accent",
          bgColor: "bg-accent/20",
        },
        {
          label: "Technical Score",
          value: 82,
          icon: BarChart3,
          color: "text-green-600",
          bgColor: "bg-green-100",
        },
        {
          label: "Team Score",
          value: 65,
          icon: Users,
          color: "text-accent",
          bgColor: "bg-accent/20",
        },
        {
          label: "Market Score",
          value: 70,
          icon: TrendingUp,
          color: "text-accent",
          bgColor: "bg-accent/20",
        },
      ],
      contributingFactors: [
        { factor: "Technical Viability", success_label: "High" },
        { factor: "Market Potential", success_label: "Medium" },
        { factor: "Financial Viability", success_label: "Medium" },
        { factor: "Management Capability", success_label: "Medium" },
        { factor: "Socio-Economic Impact", success_label: "Medium" },
        {
          factor: "Environmental and Health Impact & Gender Sensitivity",
          success_label: "Medium",
        },
      ],
    };
  } else {
    return {
      keyMetrics: [
        {
          label: "Financial Score",
          value: 92,
          icon: DollarSign,
          color: "text-green-600",
          bgColor: "bg-green-100",
        },
        {
          label: "Technical Score",
          value: 89,
          icon: BarChart3,
          color: "text-green-600",
          bgColor: "bg-green-100",
        },
        {
          label: "Team Score",
          value: 82,
          icon: Users,
          color: "text-green-600",
          bgColor: "bg-green-100",
        },
        {
          label: "Market Score",
          value: 78,
          icon: TrendingUp,
          color: "text-green-600",
          bgColor: "bg-green-100",
        },
      ],
      contributingFactors: [
        { factor: "Technical Viability", success_label: "High" },
        { factor: "Market Potential", success_label: "High" },
        { factor: "Financial Viability", success_label: "High" },
        { factor: "Management Capability", success_label: "High" },
        { factor: "Socio-Economic Impact", success_label: "High" },
        {
          factor: "Environmental and Health Impact & Gender Sensitivity",
          success_label: "High",
        },
      ],
    };
  }
};

export const getAIAnalysisSummary = (
  selectedProject: ProjectProposal
): AIAnalysisSummary => {
  if (selectedProject.id === "1") {
    return {
      strengths: "strengths.",
      areasForAttention: "areas for attention.",
      marketAssessment: "-market assessment.",
    };
  }

  return {
    strengths: "----",
    areasForAttention: "----",
    marketAssessment: "----",
  };
};
