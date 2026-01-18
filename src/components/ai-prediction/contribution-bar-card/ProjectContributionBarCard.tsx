import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui";
import { BarChart3 } from "lucide-react";
import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Bar,
  BarChart,
  Cell,
  Tooltip as RechartsTooltip,
} from "recharts";
import { getBarColor } from "../../../utils/prediction-page-utils";
import { ContributingFactor } from "@/types/prediction-page-types";

interface ContributionBarProps {
  contributingFactors: ContributingFactor[];
}
export function ContributionBar({ contributingFactors }: ContributionBarProps) {
  return (
    <div>
      <Card className="border-[#0033A0]/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#0033A0]">
            <BarChart3 className="w-5 h-5" />
            Contributing Factors to Success Rate
          </CardTitle>
          <CardDescription>
            AI analysis of key factors influencing the predicted success rate
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={contributingFactors}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 180, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                type="number"
                domain={[0, 100]}
                stroke="#6b7280"
                label={{
                  value: "Score (%)",
                  position: "insideBottom",
                  offset: -5,
                  fill: "#374151",
                }}
              />
              <YAxis
                type="category"
                dataKey="factor"
                stroke="#6b7280"
                width={170}
              />
              <RechartsTooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
                cursor={{ fill: "rgba(0, 51, 160, 0.05)" }}
              />
              <Bar dataKey="score" radius={[0, 8, 8, 0]}>
                {contributingFactors.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getBarColor(entry.score)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-600 rounded"></div>
              <span className="text-gray-600">Strong (75-100%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#FCD116] rounded"></div>
              <span className="text-gray-600">Moderate (60-74%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#CE1126] rounded"></div>
              <span className="text-gray-600">Weak (&lt;60%)</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
