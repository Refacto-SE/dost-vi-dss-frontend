import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { FileText } from "lucide-react";
import { ProjectProposal } from "@/types/prediction";

interface ProjectInfoProps {
  activeProject: ProjectProposal;
}

export function ProjectInfo({ activeProject }: ProjectInfoProps) {
  return (
    <div>
      <Card className="lg:col-span-1 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <FileText className="w-5 h-5" />
            Project Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Project Title
            </p>
            <p className="font-medium">{activeProject.project_title}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Proponent
            </p>
            <p>{activeProject.proponent.name}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Sector
            </p>
            <p>{activeProject.sector}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Budget
            </p>
            <p>{activeProject.budget}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Duration
            </p>
            <p>{activeProject.duration_months}</p>
          </div>

          <div className="pt-4 border-t">
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Analysis Date
            </p>
            <p>{activeProject.last_updated}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
