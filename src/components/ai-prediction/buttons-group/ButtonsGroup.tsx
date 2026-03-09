import { Button } from "@/components/ui";
import { Lightbulb, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { useProjectSelection } from "@/stores";

export function ButtonsGroup() {
  const router = useRouter();
  const { selectedProjectId } = useProjectSelection();

  const recommendationPath = selectedProjectId
    ? `/recommendation?projectId=${encodeURIComponent(selectedProjectId)}`
    : "/recommendation";

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Button
        onClick={() => router.push(recommendationPath)}
        className="bg-primary cursor-pointer hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all"
        size="lg"
      >
        <Lightbulb className="w-5 h-5 mr-2" />
        View AI Recommendations
      </Button>

      <Button
        variant="outline"
        size="lg"
        className="border-primary cursor-pointer text-primary hover:bg-primary/10"
      >
        <Download className="w-5 h-5 mr-2" />
        Export Full Result
      </Button>

      <Button
        variant="outline"
        size="lg"
        onClick={() => router.push("/upload-project")}
        className="border-primary cursor-pointer text-primary hover:bg-primary/10"
      >
        Upload Another Proposal
      </Button>
    </div>
  );
}
