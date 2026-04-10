import { Button } from "@/components/ui";
import { ProjectProposal } from "@/types/prediction";
import { Lightbulb, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { useProjectSelection } from "@/stores";
import { useIndividualProjectExport } from "@/hooks/export";

interface ButtonsGroupProps {
  selectedProject: ProjectProposal;
}

export function ButtonsGroup({ selectedProject }: ButtonsGroupProps) {
  const router = useRouter();
  const { selectedProjectId } = useProjectSelection();
  const { exportProjectPdf, isExporting } = useIndividualProjectExport();

  const recommendationPath = selectedProjectId
    ? `/recommendation?projectId=${encodeURIComponent(selectedProjectId)}`
    : "/recommendation";

  return (
    <div
      id="prediction-export-nav"
      className="flex flex-col sm:flex-row gap-4 justify-center"
    >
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
        onClick={() => exportProjectPdf(selectedProject?.id)}
        disabled={isExporting}
      >
        <Download className="w-5 h-5 mr-2" />
        {isExporting ? "Preparing PDF..." : "Export Full Result"}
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
