"use client";

import { Calendar } from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Calendar as CalendarComponent,
} from "@/components/ui";
import { useState } from "react";
import { format, subDays, subMonths } from "date-fns";
import {
  AllBtn,
  HalfYearBtn,
  MonthBtn,
  QuarterlyBtn,
  YearBtn,
} from "./filter-buttons";

export interface BtnProps {
  activeRange: string;
  handleQuickDateRange: (range: string) => void;
}

interface FilterBarProps {
  activeRange: string;
  setActiveRange: (range: string) => void;
  dateRange: { from?: Date; to?: Date };
  setDateRange: (range: { from?: Date; to?: Date }) => void;
}

export function FilterBar({
  activeRange,
  setActiveRange,
  dateRange,
  setDateRange,
}: FilterBarProps) {
  const [showCustomCalendar, setShowCustomCalendar] = useState(false);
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
      <Card className="border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
        <CardContent>
          <div className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/15">
                  <Calendar className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-tight text-primary">
                    Dashboard Period
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {dateRange.from && dateRange.to
                      ? `${format(dateRange.from, "MMM dd, yyyy")} – ${format(dateRange.to, "MMM dd, yyyy")}`
                      : "All Time"}
                  </p>
                </div>
              </div>

              <div id="dash-date-filter" className="flex flex-wrap gap-2">
                <AllBtn
                  activeRange={activeRange}
                  handleQuickDateRange={handleQuickDateRange}
                />
                <MonthBtn
                  activeRange={activeRange}
                  handleQuickDateRange={handleQuickDateRange}
                />
                <QuarterlyBtn
                  activeRange={activeRange}
                  handleQuickDateRange={handleQuickDateRange}
                />
                <HalfYearBtn
                  activeRange={activeRange}
                  handleQuickDateRange={handleQuickDateRange}
                />
                <YearBtn
                  activeRange={activeRange}
                  handleQuickDateRange={handleQuickDateRange}
                />
                <Popover
                  open={showCustomCalendar}
                  onOpenChange={setShowCustomCalendar}
                >
                  <PopoverTrigger asChild>
                    <Button
                      id="custom-date-filter"
                      variant={activeRange === "custom" ? "default" : "outline"}
                      size="sm"
                      className={
                        activeRange === "custom"
                          ? "bg-primary text-white cursor-pointer text-xs h-8"
                          : "border-primary text-primary cursor-pointer hover:bg-primary/10 text-xs h-8"
                      }
                    >
                      <Calendar className="w-3 h-3 mr-1" />
                      Custom
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="z-30 w-auto p-0"
                    align="end"
                    side="bottom"
                    sideOffset={8}
                    avoidCollisions={false}
                  >
                    <div className="p-3 space-y-3">
                      <div className="flex gap-4">
                        <div>
                          <p className="mb-1 text-xs font-medium text-primary">
                            Start Date
                          </p>
                          <CalendarComponent
                            mode="single"
                            selected={tempDateRange.from}
                            onSelect={(date) =>
                              setTempDateRange({ ...tempDateRange, from: date })
                            }
                            captionLayout="dropdown"
                            className="w-60 rounded-md border"
                          />
                        </div>
                        <div>
                          <p className="mb-1 text-xs font-medium text-primary">
                            End Date
                          </p>
                          <CalendarComponent
                            mode="single"
                            selected={tempDateRange.to}
                            onSelect={(date) =>
                              setTempDateRange({ ...tempDateRange, to: date })
                            }
                            captionLayout="dropdown"
                            className="w-60 rounded-md border"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs">
                          {tempDateRange.from && tempDateRange.to ? (
                            tempDateRange.from > tempDateRange.to ? (
                              <span className="text-red-500">
                                End Date cannot be earlier than the Start Date
                              </span>
                            ) : (
                              `${format(tempDateRange.from, "MMM dd, yyyy")} – ${format(
                                tempDateRange.to,
                                "MMM dd, yyyy"
                              )}`
                            )
                          ) : tempDateRange.from ? (
                            `${format(tempDateRange.from, "MMM dd, yyyy")} – Select end date`
                          ) : (
                            <span className="text-muted-foreground">
                              Select date range
                            </span>
                          )}
                        </p>
                        <Button
                          onClick={() => {
                            setDateRange(tempDateRange);
                            setShowCustomCalendar(false);
                            setActiveRange("custom");
                          }}
                          disabled={
                            !tempDateRange.from ||
                            !tempDateRange.to ||
                            tempDateRange.from > tempDateRange.to
                          }
                          size="sm"
                          className="cursor-pointer bg-primary text-xs h-8 px-6 hover:bg-primary/90"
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
