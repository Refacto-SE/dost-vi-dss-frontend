import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { factorsData } from "@/data/mockDataDashboard";
import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Bar,
  BarChart,
  Tooltip,
} from "recharts";
import { BarChart3 } from "lucide-react";
export function TopFactorsGraph() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#0033A0]" />
            Top Success Factors
          </CardTitle>
          <CardDescription>
            Factors with highest impact on project success
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={factorsData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="factor" type="category" width={180} />
              <Tooltip formatter={(value) => [`${value}%`, "Impact Score"]} />
              <Bar dataKey="impact" fill="#0033A0" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
