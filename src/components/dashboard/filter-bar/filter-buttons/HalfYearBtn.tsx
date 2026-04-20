import { Button } from "@/components/ui";
import { BtnProps } from "../FilterBar";

export function HalfYearBtn({ activeRange, handleQuickDateRange }: BtnProps) {
  return (
    <div>
      <Button
        variant={activeRange === "6months" ? "default" : "outline"}
        size="sm"
        onClick={() => handleQuickDateRange("6months")}
        className={
          activeRange === "6months"
            ? "bg-primary text-white cursor-pointer text-xs h-8"
            : "border-primary/30 text-primary cursor-pointer hover:bg-primary/10 text-xs h-8"
        }
      >
        6 Months
      </Button>
    </div>
  );
}
