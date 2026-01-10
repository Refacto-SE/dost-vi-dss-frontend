import { DollarSign, BarChart3, Users, TrendingUp } from "lucide-react";
import { ProjectProposal } from "./ProjectContext";

export function getProjectData(selectedProject: ProjectProposal) {
  if (selectedProject.id === "1") {
    return {
      keyMetrics: [
        {
          label: "Financial Score",
          value: 18,
          icon: DollarSign,
          color: "text-[#CE1126]",
          bgColor: "bg-[#CE1126]/10",
        },
        {
          label: "Technical Score",
          value: 32,
          icon: BarChart3,
          color: "text-[#CE1126]",
          bgColor: "bg-[#CE1126]/10",
        },
        {
          label: "Team Score",
          value: 25,
          icon: Users,
          color: "text-[#CE1126]",
          bgColor: "bg-[#CE1126]/10",
        },
        {
          label: "Market Score",
          value: 15,
          icon: TrendingUp,
          color: "text-[#CE1126]",
          bgColor: "bg-[#CE1126]/10",
        },
      ],
      contributingFactors: [
        { factor: "Technical Viability", score: 32, category: "critical" },
        { factor: "Market Potential", score: 15, category: "critical" },
        { factor: "Financial Viability", score: 18, category: "critical" },
        { factor: "Management Capability", score: 25, category: "critical" },
        { factor: "Socio-Economic Impact", score: 20, category: "critical" },
        {
          factor: "Environmental and Health Impact & Gender Sensitivity",
          score: 28,
          category: "critical",
        },
      ],
    };
  }
}

export function getAIAnalysisSummary(selectedProject: ProjectProposal) {
  if (selectedProject.id === "1") {
    return {
      strengths: "--------------------------------------.",
      areasForAttention: "----------------------------------.",
      marketAssessment: "------------------------------------.",
    };
  }
}
