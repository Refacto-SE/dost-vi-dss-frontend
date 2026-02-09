import { Download } from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";

interface ExportFileProps {
  handleExportPDF: () => void;
  handleExportExcel: () => void;
}
export function ExportFileOptions({
  handleExportPDF,
  handleExportExcel,
}: ExportFileProps) {
  return (
    <div>
      <Card className="bg-linear-to-r from-blue-50 to-red-50 border-blue/20 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Download className="w-5 h-5" />
            Quick Export Options
          </CardTitle>
          <CardDescription>
            Download reports in multiple formats
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={handleExportPDF}
              className="bg-primary hover:bg-primary/90 shadow-md"
            >
              <Download className="w-4 h-4 mr-2" />
              PDF Report
            </Button>
            <Button
              variant="outline"
              onClick={handleExportExcel}
              className="border-primary text-primary hover:bg-primary/10"
            >
              <Download className="w-4 h-4 mr-2" />
              Excel Data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
