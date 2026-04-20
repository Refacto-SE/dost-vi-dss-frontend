import { Button } from "@/components/ui";
import { BtnProps } from "../FilterBar";

export function MonthBtn({ activeRange, handleQuickDateRange }: BtnProps) {
  return (
    <div>
      <Button
        variant={activeRange === "30days" ? "default" : "outline"}
        size="sm"
        onClick={() => handleQuickDateRange("30days")}
        className={
          activeRange === "30days"
            ? "bg-primary text-white cursor-pointer text-xs h-8"
            : "border-primary/30 text-primary cursor-pointer hover:bg-primary/10 text-xs h-8"
        }
      >
        30 Days
      </Button>
    </div>
  );
}
