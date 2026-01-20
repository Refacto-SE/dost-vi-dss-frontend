import { FileText } from "lucide-react";

export function ReportsPageHeader() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <FileText className="w-6 h-6 text-[#0033A0]" />
        <h1 className="text-2xl font-bold text-[#0033A0]">
          Reports & Analytics
        </h1>
      </div>
      <p className="text-muted-foreground">
        Generate comprehensive reports and export analytical insights
      </p>
    </div>
  );
}
