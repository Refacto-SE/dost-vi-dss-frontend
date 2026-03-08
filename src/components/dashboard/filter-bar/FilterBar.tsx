import { Calendar } from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Calendar as CalendarComponent,
} from "../../ui";
import { useState } from "react";
import { format, subDays, subMonths } from "date-fns";

// interface FilterBarProps{}

export function FilterBar() {
  const [showCustomCalendar, setShowCustomCalendar] = useState(false);
  const [activeRange, setActiveRange] = useState("all");
  const [dateRange, setDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: undefined,
    to: undefined,
  });
  const [tempDateRange, setTempDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: undefined,
    to: undefined,
  });

  const handleQuickDateRange = (range: string) => {
    const today = new Date();
    setActiveRange(range);
    switch (range) {
      case "all":
        setDateRange({ from: undefined, to: undefined });
        break;
      case "30days":
        setDateRange({ from: subDays(today, 30), to: today });
        break;
      case "3months":
        setDateRange({ from: subMonths(today, 3), to: today });
        break;
      case "6months":
        setDateRange({ from: subMonths(today, 6), to: today });
        break;
      case "1year":
        setDateRange({ from: subMonths(today, 12), to: today });
        break;
    }
  };

  return (
    <div>
      <Card className="border-[#0033A0]/20 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#0033A0]/10 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-[#0033A0]" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-[#0033A0]">
                    Dashboard Period
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {dateRange.from && dateRange.to
                      ? `${format(dateRange.from, "MMM dd, yyyy")} – ${format(dateRange.to, "MMM dd, yyyy")}`
                      : "All Time"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant={activeRange === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleQuickDateRange("all")}
                  className={
                    activeRange === "all"
                      ? "bg-[#0033A0] text-white text-xs h-8"
                      : "border-[#0033A0]/30 text-[#0033A0] hover:bg-[#0033A0]/10 text-xs h-8"
                  }
                >
                  All
                </Button>
                <Button
                  variant={activeRange === "30days" ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleQuickDateRange("30days")}
                  className={
                    activeRange === "30days"
                      ? "bg-[#0033A0] text-white text-xs h-8"
                      : "border-[#0033A0]/30 text-[#0033A0] hover:bg-[#0033A0]/10 text-xs h-8"
                  }
                >
                  30 Days
                </Button>
                <Button
                  variant={activeRange === "3months" ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleQuickDateRange("3months")}
                  className={
                    activeRange === "3months"
                      ? "bg-[#0033A0] text-white text-xs h-8"
                      : "border-[#0033A0]/30 text-[#0033A0] hover:bg-[#0033A0]/10 text-xs h-8"
                  }
                >
                  3 Months
                </Button>
                <Button
                  variant={activeRange === "6months" ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleQuickDateRange("6months")}
                  className={
                    activeRange === "6months"
                      ? "bg-[#0033A0] text-white text-xs h-8"
                      : "border-[#0033A0]/30 text-[#0033A0] hover:bg-[#0033A0]/10 text-xs h-8"
                  }
                >
                  6 Months
                </Button>
                <Button
                  variant={activeRange === "1year" ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleQuickDateRange("1year")}
                  className={
                    activeRange === "1year"
                      ? "bg-[#0033A0] text-white text-xs h-8"
                      : "border-[#0033A0]/30 text-[#0033A0] hover:bg-[#0033A0]/10 text-xs h-8"
                  }
                >
                  1 Year
                </Button>
                <Popover
                  open={showCustomCalendar}
                  onOpenChange={setShowCustomCalendar}
                >
                  <PopoverTrigger asChild>
                    <Button
                      variant={activeRange === "custom" ? "default" : "outline"}
                      size="sm"
                      className={
                        activeRange === "custom"
                          ? "bg-[#0033A0] text-white text-xs h-8"
                          : "border-[#0033A0] text-[#0033A0] hover:bg-[#0033A0]/10 text-xs h-8"
                      }
                    >
                      <Calendar className="w-3 h-3 mr-1" />
                      Custom
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="end">
                    <div className="p-3 space-y-3">
                      <div className="flex gap-4">
                        <div>
                          <p className="text-xs font-medium mb-1 text-[#0033A0]">
                            Start Date
                          </p>
                          <CalendarComponent
                            mode="single"
                            selected={tempDateRange.from}
                            onSelect={(date) =>
                              setTempDateRange({ ...tempDateRange, from: date })
                            }
                            className="rounded-md border"
                          />
                        </div>
                        <div>
                          <p className="text-xs font-medium mb-1 text-[#0033A0]">
                            End Date
                          </p>
                          <CalendarComponent
                            mode="single"
                            selected={tempDateRange.to}
                            onSelect={(date) =>
                              setTempDateRange({ ...tempDateRange, to: date })
                            }
                            className="rounded-md border"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs text-muted-foreground">
                          {tempDateRange.from && tempDateRange.to
                            ? `${format(tempDateRange.from, "MMM dd, yyyy")} – ${format(tempDateRange.to, "MMM dd, yyyy")}`
                            : tempDateRange.from
                              ? `${format(tempDateRange.from, "MMM dd, yyyy")} – Select end date`
                              : "Select date range"}
                        </p>
                        <Button
                          onClick={() => {
                            setDateRange(tempDateRange);
                            setShowCustomCalendar(false);
                            setActiveRange("custom");
                          }}
                          disabled={!tempDateRange.from || !tempDateRange.to}
                          size="sm"
                          className="bg-[#0033A0] hover:bg-[#0033A0]/90 text-xs h-8 px-6"
                        >
                          Apply
                        </Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
