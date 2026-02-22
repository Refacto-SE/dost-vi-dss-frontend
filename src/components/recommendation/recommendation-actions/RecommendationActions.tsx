import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface RecommendationActionsProps {
  onNavigate: (page: "prediction" | "reports") => void;
}

export function RecommendationActions({
  onNavigate,
}: RecommendationActionsProps) {
  return (
    <div className="flex gap-3 justify-center mb-6">
      <Button
        variant="outline"
        onClick={() => onNavigate("prediction")}
        className="border-primary text-primary hover:bg-primary/10"
      >
        Back to Predictions
      </Button>
      <Button
        className="bg-primary hover:bg-primary/90"
        onClick={() => {
          // TODO: Implement report download functionality
        }}
      >
        <Download className="w-4 h-4 mr-2" />
        Export Full Result
      </Button>
    </div>
  );
}
