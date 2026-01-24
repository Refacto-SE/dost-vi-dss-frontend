import { Button } from "@/components/ui";
import { Lightbulb, Download } from "lucide-react";
import { useRouter } from "next/navigation";

export function ButtonsGroup() {
  const router = useRouter();
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Button
        onClick={() => router.push("(evaluations)/recommendations")}
        className="bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all"
        size="lg"
      >
        <Lightbulb className="w-5 h-5 mr-2" />
        View AI Recommendations
      </Button>

      <Button
        variant="outline"
        size="lg"
        className="border-primary text-primary hover:bg-primary/10"
      >
        <Download className="w-5 h-5 mr-2" />
        Download Report (PDF)
      </Button>

      <Button
        variant="outline"
        size="lg"
        onClick={() => router.push("/upload-project")}
        className="border-primary text-primary hover:bg-primary/10"
      >
        Upload Another Proposal
      </Button>
    </div>
  );
}
