import { X, Search, ChevronUp, ChevronDown, Minus, List } from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from "@/components/ui";
import { SectorIndicatorData } from "@/types/dashboard";
import { getSectorColor } from "@/utils/dashboard";

interface SectorPerformanceProps {
  sectors: SectorIndicatorData[];
  selectedSector: string;
  setSelectedSector: (sector: string) => void;
  sectorSearch: string;
  setSectorSearch: (value: string) => void;
}

export function SectorPerformance({
  sectors,
  selectedSector,
  setSelectedSector,
  sectorSearch,
  setSectorSearch,
}: SectorPerformanceProps) {
  const filteredSectors = sectors.filter((s) =>
    s.sector.toLowerCase().includes(sectorSearch.toLowerCase())
  );
  const sortedSectors = [...filteredSectors].sort(
    (a, b) => b.success - a.success
  );

  return (
    <div id="dash-sector-table">
      <Card className="border-primary/20 shadow-md">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2 text-base">
                <List className="h-5 w-5 text-primary" />
                Sector Performance
              </CardTitle>
              <CardDescription>
                {sectors.length > 0
                  ? `${sectors.length} priority sectors · Click a row to filter the dashboard`
                  : `No data available`}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {selectedSector !== "All Sectors" && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedSector("All Sectors")}
                  className="h-7 text-xs border-primary/30 text-primary"
                >
                  <X className="w-3 h-3 mr-1" />
                  Clear
                </Button>
              )}
              <div id="dash-sector-search-bar" className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search sectors..."
                  value={sectorSearch}
                  onChange={(e) => setSectorSearch(e.target.value)}
                  className="h-7 text-xs pl-8 w-[180px]"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="overflow-x-auto">
            <div className="grid grid-cols-[32px_1fr_72px_64px_56px] sm:grid-cols-[32px_1fr_80px_80px_64px] gap-x-2 px-5 py-1.5 text-[10px] text-muted-foreground uppercase tracking-wider border-b">
              <span>#</span>
              <span>Sector</span>
              <span className="text-center">Success</span>
              <span className="text-center">Projects</span>
              <span className="text-center">Trend</span>
            </div>
            <div id="dash-sector-list" className="max-h-[400px] ">
              {sortedSectors.length === 0 ? (
                <div className="flex h-[200px] flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 text-slate-600">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
                    <List className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-base font-semibold tracking-tight text-slate-900">
                    No Sector Data
                  </p>
                  <p className="text-sm text-slate-500">
                    No sector performance data for the selected period
                  </p>
                </div>
              ) : (
                <>
                  {sortedSectors.map((sector, index) => {
                    const rank = index + 1;
                    const isSelected = selectedSector === sector.sector;
                    const color = getSectorColor(sector.success);

                    return (
                      <div
                        key={sector.sector}
                        onClick={() =>
                          setSelectedSector(
                            isSelected ? "All Sectors" : sector.sector
                          )
                        }
                        className={`grid grid-cols-[32px_1fr_72px_64px_56px] sm:grid-cols-[32px_1fr_80px_80px_64px] gap-x-2 px-3 py-2.5 cursor-pointer transition-all border-b border-gray-50 ${
                          isSelected
                            ? "bg-primary/5 border-l-2 border-l-primary"
                            : "hover:bg-gray-50/80"
                        }`}
                      >
                        <span
                          className={`text-xs tabular-nums ${
                            rank <= 3
                              ? "font-bold text-primary"
                              : "text-muted-foreground"
                          }`}
                        >
                          {rank}
                        </span>

                        <div className="min-w-12">
                          <p
                            className={`text-xs ${
                              isSelected
                                ? "font-semibold text-primary"
                                : "font-medium group-hover:text-primary"
                            }`}
                            title={sector.sector}
                          >
                            {sector.sector}
                          </p>
                          <div className="mt-1 h-1 bg-gray-100 rounded-full w-full max-w-[120px]">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${sector.success}%`,
                                backgroundColor: color,
                              }}
                            />
                          </div>
                        </div>

                        <div className="text-center">
                          <span
                            className="text-xs font-bold tabular-nums"
                            style={{ color }}
                          >
                            {sector.success.toFixed(2)}%
                          </span>
                        </div>

                        <div className="text-center">
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {sector.projects}
                          </span>
                        </div>

                        <div className="flex items-center justify-end gap-0.5">
                          {sector.trend > 0 ? (
                            <ChevronUp className="w-3 h-3 text-green-600" />
                          ) : sector.trend < 0 ? (
                            <ChevronDown className="h-3 w-3 text-destructive" />
                          ) : (
                            <Minus className="w-3 h-3 text-muted-foreground" />
                          )}
                          <span
                            className={`text-[10px] tabular-nums ${
                              sector.trend > 0
                                ? "text-green-600"
                                : sector.trend < 0
                                  ? "text-destructive"
                                  : "text-muted-foreground"
                            }`}
                          >
                            {sector.trend > 0 ? "+" : ""}
                            {sector.trend.toFixed(2)}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
