import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui";
import { LineChartIcon, TrendingUp } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Line,
} from "recharts";
import { DashboardData } from "@/types/dashboard";

interface SuccessRateGraphProps {
  graphData: DashboardData;
}

export function SuccessRateGraph({ graphData }: SuccessRateGraphProps) {
  const formattedData = graphData.successRate.map((d) => {
    const [year, month] = d.month.split("-");
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return {
      monthLabel: `${monthNames[parseInt(month, 10) - 1]} ${year}`,
      rate: Number(d.rate.toFixed(2)),
    };
  });

  return (
    <div className="grid grid-cols-1 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#0033A0]" />
            Success Rate Trend
          </CardTitle>
          <CardDescription>Project success rate per month</CardDescription>
        </CardHeader>
        <CardContent>
          {formattedData.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[250px] text-muted-foreground">
              <LineChartIcon className="w-17 h-17 mb-2 text-[#0033A0]" />
              <p className="text-xl font-bold">No Data Available</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={formattedData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="monthLabel" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, "Success Rate"]} />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#0033A0"
                  strokeWidth={3}
                  dot={{ fill: "#0033A0", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
