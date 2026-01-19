import { Button } from "@/components/ui";
import { Lightbulb, Download } from "lucide-react";
import { useRouter } from "next/navigation";

export function ButtonsGroup() {
  const router = useRouter();
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Button
        onClick={() => router.push("(evaluations)/recommendations")}
        className="bg-[#0033A0] hover:bg-[#0033A0]/90 shadow-lg hover:shadow-xl transition-all"
        size="lg"
      >
        <Lightbulb className="w-5 h-5 mr-2" />
        View AI Recommendations
      </Button>

      <Button
        variant="outline"
        size="lg"
        className="border-[#0033A0] text-[#0033A0] hover:bg-[#0033A0]/10"
      >
        <Download className="w-5 h-5 mr-2" />
        Download Report (PDF)
      </Button>

      <Button
        variant="outline"
        size="lg"
        onClick={() => router.push("(evaluations)/upload-project")}
        className="border-[#0033A0] text-[#0033A0] hover:bg-[#0033A0]/10"
      >
        Upload Another Proposal
      </Button>
    </div>
  );
}
