import { Button } from "@/components/ui";
import { BtnProps } from "../FilterBar";

export function QuarterlyBtn({ activeRange, handleQuickDateRange }: BtnProps) {
  return (
    <div>
      <Button
        variant={activeRange === "3months" ? "default" : "outline"}
        size="sm"
        onClick={() => handleQuickDateRange("3months")}
        className={
          activeRange === "3months"
            ? "bg-[#0033A0] text-white cursor-pointer text-xs h-8"
            : "border-[#0033A0]/30 text-[#0033A0] cursor-pointer hover:bg-[#0033A0]/10 text-xs h-8"
        }
      >
        3 Months
      </Button>
    </div>
  );
}
