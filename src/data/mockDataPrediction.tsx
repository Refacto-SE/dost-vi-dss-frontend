// import { DollarSign, BarChart3, Users, TrendingUp } from "lucide-react";
// import { ProjectProposal } from "@/types/prediction";
// import {
//   AIAnalysisSummary,
//   ContributingFactor,
//   KeyMetrics,
// } from "@/types/prediction";

// interface ProjectData {
//   keyMetrics: KeyMetrics[];
//   contributingFactors: ContributingFactor[];
// }

// //Test Data
// export const project: ProjectProposal[] = [
//   {
//     id: "1",
//     title: "Smart Irrigation System for Sustainable Agriculture",
//     proponent: "AgroTech Solutions Inc.",
//     sector: "Agriculture",
//     budget: "PHP 2,500,000",
//     duration: "18 months",
//     submissionDate: "2024-10-08",
//     status: "Analyzed",
//     successRate: 88,
//     confidence: 92,
//     analysisDate: "2024-10-08",
//   },
//   {
//     id: "2",
//     title: "Community Solar Microgrid Initiative",
//     proponent: "SunPower Cooperative",
//     sector: "Energy",
//     budget: "PHP 4,200,000",
//     duration: "24 months",
//     submissionDate: "2024-09-15",
//     status: "Analyzed",
//     successRate: 62,
//     confidence: 68,
//     analysisDate: "2024-09-20",
//   },
//   {
//     id: "3",
//     title: "Blockchain-Based Logistics Tracking",
//     proponent: "ChainLink Logistics Corp.",
//     sector: "Technology",
//     budget: "PHP 6,800,000",
//     duration: "30 months",
//     submissionDate: "2024-08-01",
//     status: "Analyzed",
//     successRate: 28,
//     confidence: 35,
//     analysisDate: "2024-08-05",
//   },
// ];

// export const getProjectData = (selectedProject: {
//   id: string;
// }): ProjectData => {
//   if (selectedProject.id === "3") {
//     return {
//       keyMetrics: [
//         {
//           label: "Financial Score",
//           value: 18,
//           icon: DollarSign,
//           color: "text-destructive",
//           bgColor: "bg-destructive/10",
//         },
//         {
//           label: "Technical Score",
//           value: 32,
//           icon: BarChart3,
//           color: "text-destructive",
//           bgColor: "bg-destructive/10",
//         },
//         {
//           label: "Team Score",
//           value: 25,
//           icon: Users,
//           color: "text-destructive",
//           bgColor: "bg-destructive/10",
//         },
//         {
//           label: "Market Score",
//           value: 15,
//           icon: TrendingUp,
//           color: "text-destructive",
//           bgColor: "bg-destructive/10",
//         },
//       ],
//       contributingFactors: [
//         { factor: "Technical Viability", score: 32, category: "critical" },
//         { factor: "Market Potential", score: 15, category: "critical" },
//         { factor: "Financial Viability", score: 18, category: "critical" },
//         { factor: "Management Capability", score: 25, category: "critical" },
//         { factor: "Socio-Economic Impact", score: 20, category: "critical" },
//         {
//           factor: "Environmental and Health Impact & Gender Sensitivity",
//           score: 28,
//           category: "critical",
//         },
//       ],
//     };
//   } else if (selectedProject.id === "2") {
//     return {
//       keyMetrics: [
//         {
//           label: "Financial Score",
//           value: 75,
//           icon: DollarSign,
//           color: "text-accent",
//           bgColor: "bg-accent/20",
//         },
//         {
//           label: "Technical Score",
//           value: 82,
//           icon: BarChart3,
//           color: "text-green-600",
//           bgColor: "bg-green-100",
//         },
//         {
//           label: "Team Score",
//           value: 65,
//           icon: Users,
//           color: "text-accent",
//           bgColor: "bg-accent/20",
//         },
//         {
//           label: "Market Score",
//           value: 70,
//           icon: TrendingUp,
//           color: "text-accent",
//           bgColor: "bg-accent/20",
//         },
//       ],
//       contributingFactors: [
//         { factor: "Technical Viability", score: 82, category: "strong" },
//         { factor: "Market Potential", score: 70, category: "moderate" },
//         { factor: "Financial Viability", score: 75, category: "moderate" },
//         { factor: "Management Capability", score: 65, category: "moderate" },
//         { factor: "Socio-Economic Impact", score: 68, category: "moderate" },
//         {
//           factor: "Environmental and Health Impact & Gender Sensitivity",
//           score: 73,
//           category: "moderate",
//         },
//       ],
//     };
//   } else {
//     return {
//       keyMetrics: [
//         {
//           label: "Financial Score",
//           value: 92,
//           icon: DollarSign,
//           color: "text-green-600",
//           bgColor: "bg-green-100",
//         },
//         {
//           label: "Technical Score",
//           value: 89,
//           icon: BarChart3,
//           color: "text-green-600",
//           bgColor: "bg-green-100",
//         },
//         {
//           label: "Team Score",
//           value: 82,
//           icon: Users,
//           color: "text-green-600",
//           bgColor: "bg-green-100",
//         },
//         {
//           label: "Market Score",
//           value: 78,
//           icon: TrendingUp,
//           color: "text-green-600",
//           bgColor: "bg-green-100",
//         },
//       ],
//       contributingFactors: [
//         { factor: "Technical Viability", score: 89, category: "strong" },
//         { factor: "Market Potential", score: 78, category: "strong" },
//         { factor: "Financial Viability", score: 92, category: "strong" },
//         { factor: "Management Capability", score: 82, category: "strong" },
//         { factor: "Socio-Economic Impact", score: 85, category: "strong" },
//         {
//           factor: "Environmental and Health Impact & Gender Sensitivity",
//           score: 88,
//           category: "strong",
//         },
//       ],
//     };
//   }
// };

// export const getAIAnalysisSummary = (
//   selectedProject: ProjectProposal
// ): AIAnalysisSummary => {
//   if (selectedProject.id === "1") {
//     return {
//       strengths: "strengths.",
//       areasForAttention: "areas for attention.",
//       marketAssessment: "-market assessment.",
//     };
//   }

//   return {
//     strengths: "----",
//     areasForAttention: "----",
//     marketAssessment: "----",
//   };
// };
