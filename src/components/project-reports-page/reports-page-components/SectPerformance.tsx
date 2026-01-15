import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
} from "@/components/ui";
import { Progress } from "@radix-ui/react-progress";
import { sectorPerformance } from "../MockData";

export function SectorPerformance() {
  return (
    <div>
      <Card className="border-[#0033A0]/20 shadow-md">
        <CardHeader>
          <CardTitle className="text-[#0033A0]">
            Sector Performance Analysis
          </CardTitle>
          <CardDescription>
            Success rates and project distribution across sectors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sectorPerformance.map((sector, index) => {
              const Icon = sector.icon;
              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${sector.color}15` }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{ color: sector.color }}
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold">{sector.sector}</h3>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-xs text-muted-foreground">
                            {sector.projects} Projects
                          </span>
                          <span className="text-xs text-muted-foreground">
                            Avg: {sector.avgBudget}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right mr-3">
                        <p
                          className="text-2xl font-bold"
                          style={{ color: sector.color }}
                        >
                          {sector.success}%
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Success Rate
                        </p>
                      </div>
                      <Badge
                        className={
                          sector.success >= 80
                            ? "bg-green-100 text-green-700 hover:bg-green-100 border-green-200"
                            : sector.success >= 70
                              ? "bg-[#FCD116]/20 text-yellow-800 hover:bg-[#FCD116]/20 border-[#FCD116]/40"
                              : "bg-[#CE1126]/10 text-[#CE1126] hover:bg-[#CE1126]/10 border-[#CE1126]/30"
                        }
                      >
                        {sector.success >= 80
                          ? "Excellent"
                          : sector.success >= 70
                            ? "Good"
                            : "Needs Improvement"}
                      </Badge>
                    </div>
                  </div>
                  <Progress value={sector.success} className="h-2" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
