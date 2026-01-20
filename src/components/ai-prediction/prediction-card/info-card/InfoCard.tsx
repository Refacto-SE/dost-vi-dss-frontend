import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { FileText } from "lucide-react";
import { ProjectProposal } from "../../ProjectContext";

interface ProjectInfoProps {
  selectedProject: ProjectProposal;
}

export function ProjectInfo({ selectedProject }: ProjectInfoProps) {
  return (
    <div>
      <Card className="lg:col-span-1 border-[#0033A0]/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#0033A0]">
            <FileText className="w-5 h-5" />
            Project Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Project Title
            </p>
            <p className="font-medium">{selectedProject.title}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Proponent
            </p>
            <p>{selectedProject.proponent}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Sector
            </p>
            <p>{selectedProject.sector}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Budget
            </p>
            <p>{selectedProject.budget}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Duration
            </p>
            <p>{selectedProject.duration}</p>
          </div>

          <div className="pt-4 border-t">
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Analysis Date
            </p>
            <p>{selectedProject.analysisDate}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
