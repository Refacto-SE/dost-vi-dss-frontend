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

interface SuccessRateGraphProps {
  trendDescription: string;
  granularityOptions: { value: string; label: string; detail?: string }[];
  trendViewOverride: "auto" | "monthly" | "quarterly" | "yearly";
  setTrendViewOverride: (
    val: "auto" | "monthly" | "quarterly" | "yearly"
  ) => void;
  filteredTrend: { monthLabel: string; rate: number }[];
}

export function SuccessRateGraph({
  trendDescription,
  granularityOptions,
  trendViewOverride,
  setTrendViewOverride,
  filteredTrend,
}: SuccessRateGraphProps) {
  return (
    <div id="dash-success-trend-graph" className="grid grid-cols-1 gap-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Success Rate Trend
              </CardTitle>
              <CardDescription>
                {trendDescription || "Project success rate per month"}
              </CardDescription>
            </div>
            <div
              id="dash-success-trend-filter"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-gray-100 p-0.5"
            >
              {granularityOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() =>
                    setTrendViewOverride(
                      opt.value as "auto" | "monthly" | "quarterly" | "yearly"
                    )
                  }
                  className={`px-2.5 py-1 cursor-pointer rounded-md text-xs transition-all ${
                    trendViewOverride === opt.value
                      ? "bg-white text-primary shadow-sm font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {opt.label}
                  {opt.detail &&
                    trendViewOverride === "auto" &&
                    opt.value === "auto" && (
                      <span className="ml-1 text-[10px] opacity-60">
                        ({opt.detail})
                      </span>
                    )}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {filteredTrend.length === 0 ? (
            <div className="flex h-[250px] flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 text-slate-600">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
                <LineChartIcon className="h-7 w-7 text-[#0033A0]" />
              </div>
              <p className="text-lg font-semibold tracking-tight text-slate-900">
                No Trend Data
              </p>
              <p className="text-sm text-slate-500">
                No success-rate trend for the selected period.
              </p>
            </div>
          ) : (
            <ResponsiveContainer
              id="dash-graph-chart"
              width="100%"
              height={250}
            >
              <LineChart data={filteredTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="monthLabel"
                  angle={filteredTrend.length > 12 ? -45 : 0}
                  textAnchor={filteredTrend.length > 12 ? "end" : "middle"}
                  height={filteredTrend.length > 12 ? 60 : 30}
                  interval={
                    filteredTrend.length > 24
                      ? Math.floor(filteredTrend.length / 12) - 1
                      : 0
                  }
                  tick={{ fontSize: filteredTrend.length > 12 ? 10 : 12 }}
                />
                <YAxis
                  domain={["dataMin - 5", "dataMax + 5"]}
                  tickFormatter={(value: number) => `${value.toFixed(2)}%`}
                />
                <Tooltip
                  formatter={(value: unknown) => {
                    if (typeof value === "number") {
                      return [`${value.toFixed(2)}%`, "Success Rate"];
                    }
                    return ["N/A", "Success Rate"];
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="var(--primary)"
                  strokeWidth={filteredTrend.length > 24 ? 2 : 3}
                  dot={{
                    fill: "var(--primary)",
                    strokeWidth: 2,
                    r: filteredTrend.length > 18 ? 2 : 4,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
