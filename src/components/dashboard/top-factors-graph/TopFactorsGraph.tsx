import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Bar,
  BarChart,
  Tooltip,
  Cell,
} from "recharts";
import { BarChartHorizontal } from "lucide-react";
import { SectionFactorsData } from "@/types/dashboard";

interface TopFactorsProps {
  factorsList: SectionFactorsData[];
  selectedSector: string;
  activeSectorInfo?: { sector: string } | null;
}

export function TopFactorsBarGraph({
  factorsList,
  selectedSector,
  activeSectorInfo,
}: TopFactorsProps) {
  const formattedFactors = factorsList.map((entry) => {
    const impactNum = Number(entry.score);
    return {
      factor: entry.factor_name,
      impact:
        typeof impactNum === "number" && !isNaN(impactNum)
          ? Number(impactNum.toFixed(2))
          : 0,
    };
  });
  return (
    <div id="dash-factor-graph">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChartHorizontal className="w-5 h-5 text-[#0033A0]" />
            Top Success Factors
          </CardTitle>
          <CardDescription>
            {selectedSector === "All Sectors"
              ? "Factors with highest impact on project success"
              : `Factor performance for ${
                  activeSectorInfo?.sector || selectedSector
                }`}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {formattedFactors.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[300px] text-muted-foreground">
              <BarChartHorizontal className="w-15 h-15 mb-2 text-[#0033A0]" />
              <p className="text-xl font-bold">No Factors Available</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={formattedFactors}
                layout="vertical"
                margin={{ left: -40, right: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis
                  dataKey="factor"
                  type="category"
                  width={150}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip
                  formatter={(value) => [`${value}%`, "Average Score"]}
                  contentStyle={{ fontSize: "12px" }}
                />
                <Bar dataKey="impact" radius={[0, 4, 4, 0]}>
                  {formattedFactors.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.impact >= 85
                          ? "#10b981"
                          : entry.impact >= 75
                            ? "#FCD116"
                            : "#CE1126"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
