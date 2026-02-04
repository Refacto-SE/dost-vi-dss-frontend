import { useMemo } from "react";
import { DollarSign, Wrench, Users, TrendingUp, FileText } from "lucide-react";
import { useProject } from "@/components/project-selector/project-context/ProjectContext";
import { Recommendation } from "@/types/recommendation/recommendation.type";

export function useRecommendations(): Recommendation[] {
  const { activeProject } = useProject();

  return useMemo(() => {
    if (activeProject.project_id === "1") {
      // Critical recommendations for failing crypto project
      return [
        {
          id: 1,
          category: "Financial",
          title: "Critical: Secure Traditional Funding Sources",
          description:
            "Immediately pivot from crypto-dependent funding to traditional bank loans or government grants. Current funding model poses extreme bankruptcy risk.",
          impact: "Critical",
          icon: DollarSign,
          color: "text-red-600",
          bgColor: "bg-red-50",
          borderColor: "border-red-200",
          timeframe: "Immediate (1-2 weeks)",
          details: [
            "Apply for traditional business loans with government guarantee",
            "Seek government SETUP alternative funding programs",
            "Reduce cryptocurrency exposure to less than 10% of total funding",
            "Secure proper collateral and establish traditional debt servicing plan",
          ],
        },
        {
          id: 2,
          category: "Business Model",
          title: "Critical: Redesign Revenue Model",
          description:
            "Abandon crypto trading focus and develop sustainable, non-speculative revenue streams. Current model virtually guarantees failure.",
          impact: "Critical",
          icon: TrendingUp,
          color: "text-red-600",
          bgColor: "bg-red-50",
          borderColor: "border-red-200",
          timeframe: "Immediate (2-4 weeks)",
          details: [
            "Identify traditional technology services with stable revenue",
            "Develop subscription-based SaaS business model",
            "Remove AI trading component entirely from project scope",
            "Create realistic financial projections based on proven market data",
          ],
        },
        {
          id: 3,
          category: "Technical",
          title: "Urgent: Hire Experienced Technical Team",
          description:
            "Current team lacks necessary expertise for project scale. Failure to address will result in technical bankruptcy.",
          impact: "High",
          icon: Users,
          color: "text-orange-600",
          bgColor: "bg-orange-50",
          borderColor: "border-orange-200",
          timeframe: "2-4 weeks",
          details: [
            "Hire senior blockchain developer with proven track record",
            "Engage technical consultant for project architecture review",
            "Establish technical advisory board with industry experts",
            "Develop comprehensive technical training program for existing team",
          ],
        },
      ];
    } else if (activeProject.project_id === "2") {
      // Moderate risk aquaculture project
      return [
        {
          id: 1,
          category: "Financial",
          title: "Establish Contingency Reserve",
          description:
            "Increase financial buffer to handle aquaculture-specific risks and seasonal variations.",
          impact: "Medium",
          icon: DollarSign,
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          borderColor: "border-yellow-200",
          timeframe: "4-6 weeks",
          details: [
            "Secure additional 20% contingency funding",
            "Establish emergency fund for weather-related disruptions",
            "Negotiate flexible payment terms with suppliers",
            "Create risk-adjusted financial projections",
          ],
        },
        {
          id: 2,
          category: "Technical",
          title: "Strengthen Aquaculture Expertise",
          description:
            "Add experienced aquaculture specialists to complement AI technology expertise.",
          impact: "Medium",
          icon: Users,
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          borderColor: "border-yellow-200",
          timeframe: "3-4 weeks",
          details: [
            "Hire experienced aquaculture consultant",
            "Partner with local fish farming cooperatives",
            "Establish technical advisory board with domain experts",
            "Develop cross-training program for tech and aquaculture teams",
          ],
        },
        {
          id: 3,
          category: "Regulatory",
          title: "Accelerate Permit Acquisition",
          description:
            "Proactively address environmental compliance to prevent project delays.",
          impact: "Medium",
          icon: FileText,
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          borderColor: "border-yellow-200",
          timeframe: "6-8 weeks",
          details: [
            "Submit all permit applications early in project timeline",
            "Engage environmental law specialist",
            "Coordinate closely with DENR and local government units",
            "Prepare comprehensive environmental impact assessment",
          ],
        },
      ];
    } else {
      // Default high-success project recommendations
      return [
        {
          id: 1,
          category: "Financial",
          title: "Optimize Equipment Procurement Strategy",
          description:
            "Consider leasing high-cost equipment instead of outright purchase to reduce initial capital requirements and improve cash flow.",
          impact: "Medium",
          icon: DollarSign,
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          borderColor: "border-yellow-200",
          timeframe: "4-6 weeks",
          details: [
            "Evaluate leasing vs. buying for major equipment",
            "Negotiate volume discounts with suppliers",
            "Consider phased procurement approach",
            "Explore government equipment financing programs",
          ],
        },
        {
          id: 2,
          category: "Technical",
          title: "Implement Backup Systems for Critical Components",
          description:
            "Add redundancy to mission-critical systems to minimize downtime and ensure consistent operation.",
          impact: "Medium",
          icon: Wrench,
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          borderColor: "border-yellow-200",
          timeframe: "6-8 weeks",
          details: [
            "Install backup servers and sensors",
            "Create offline operation protocols",
            "Establish local technical support network",
            "Implement automated failover systems",
          ],
        },
        {
          id: 3,
          category: "Team",
          title: "Enhance Team Training and Development",
          description:
            "Invest in specialized training for your team to maximize technology adoption and system efficiency.",
          impact: "Low",
          icon: Users,
          color: "text-green-600",
          bgColor: "bg-green-50",
          borderColor: "border-green-200",
          timeframe: "3-4 weeks",
          details: [
            "Conduct comprehensive technology training sessions",
            "Establish knowledge sharing protocols",
            "Create detailed user manuals and guides",
            "Implement mentorship program for new team members",
          ],
        },
      ];
    }
  }, [activeProject.project_id]);
}
