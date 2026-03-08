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
            ? "bg-[#0033A0] text-white text-xs h-8"
            : "border-[#0033A0]/30 text-[#0033A0] hover:bg-[#0033A0]/10 text-xs h-8"
        }
      >
        30 Days
      </Button>
    </div>
  );
}
