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
            ? "bg-primary text-white cursor-pointer text-xs h-8"
            : "border-primary/30 text-primary cursor-pointer hover:bg-primary/10 text-xs h-8"
        }
      >
        3 Months
      </Button>
    </div>
  );
}
