import { FileText } from "lucide-react";

export function ReportsPageHeader() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <FileText className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold text-primary">Reports & Analytics</h1>
      </div>
      <p className="text-muted-foreground">
        Generate comprehensive reports and export analytical insights
      </p>
    </div>
  );
}
