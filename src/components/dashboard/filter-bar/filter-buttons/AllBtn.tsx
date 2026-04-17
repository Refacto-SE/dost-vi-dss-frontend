import { Button } from "@/components/ui";
import { BtnProps } from "../FilterBar";

export function AllBtn({ activeRange, handleQuickDateRange }: BtnProps) {
  return (
    <div>
      <Button
        variant={activeRange === "all" ? "default" : "outline"}
        size="sm"
        onClick={() => handleQuickDateRange("all")}
        className={
          activeRange === "all"
            ? "bg-primary text-white cursor-pointer text-xs h-8"
            : "border-primary/30 text-primary cursor-pointer hover:bg-primary/10 text-xs h-8"
        }
      >
        All
      </Button>
    </div>
  );
}
