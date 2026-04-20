import { Button } from "@/components/ui";
import { BtnProps } from "../FilterBar";

export function YearBtn({ activeRange, handleQuickDateRange }: BtnProps) {
  return (
    <div>
      <Button
        variant={activeRange === "1year" ? "default" : "outline"}
        size="sm"
        onClick={() => handleQuickDateRange("1year")}
        className={
          activeRange === "1year"
            ? "bg-[#0033A0] text-white cursor-pointer text-xs h-8"
            : "border-[#0033A0]/30 text-[#0033A0] cursor-pointer hover:bg-[#0033A0]/10 text-xs h-8"
        }
      >
        1 Year
      </Button>
    </div>
  );
}
