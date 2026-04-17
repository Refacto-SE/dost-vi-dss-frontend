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
            ? "bg-primary text-white cursor-pointer text-xs h-8"
            : "border-primary/30 text-primary cursor-pointer hover:bg-primary/10 text-xs h-8"
        }
      >
        1 Year
      </Button>
    </div>
  );
}
