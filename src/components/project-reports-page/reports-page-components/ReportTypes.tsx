import { FileText, Download, BarChart3 } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
} from "@/components/ui";

interface ReportTypesProps {
  handleExportPDF: () => void;
  handleExportExcel: () => void;
}

export function ReportTypes({
  handleExportExcel,
  handleExportPDF,
}: ReportTypesProps) {
  return (
    <div>
      <Card className="border-primary/20 shadow-md">
        <CardHeader>
          <CardTitle className="text-primary">Available Report Types</CardTitle>
          <CardDescription>
            Detailed information about each report format
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-destructive/20 rounded-xl p-5 bg-linear-to-br from-white to-destructive/5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-destructive/10 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="font-semibold">Executive Summary</h3>
                  <p className="text-xs text-muted-foreground">PDF format</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Comprehensive overview of all projects, success rates, and key
                insights for decision makers.
              </p>
              <Button
                onClick={handleExportPDF}
                className="w-full bg-destructive hover:bg-destructive/90"
              >
                <Download className="w-4 h-4 mr-2" />
                Generate PDF
              </Button>
            </div>

            <div className="border border-primary/20 rounded-xl p-5 bg-linear-to-br from-white to-primary/5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Detailed Dataset</h3>
                  <p className="text-xs text-muted-foreground">Excel format</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Raw data export with all project details, evaluations, metrics,
                and historical data.
              </p>
              <Button
                onClick={handleExportExcel}
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary/10"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
