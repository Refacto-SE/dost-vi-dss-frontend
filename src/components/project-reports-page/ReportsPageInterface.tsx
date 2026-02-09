"use client";

import {
  ExportFileOptions,
  ReportsPageHeader,
  ReportTypes,
  SectorPerformance,
  SummaryCard,
} from "./reports-page-components";
import { Toaster, toast } from "sonner";

export function ReportsPageInterface() {
  const handleExportPDF = () => {
    toast.success("PDF report will be generated and downloaded.");
  };

  const handleExportExcel = () => {
    toast.success("Excel dataset will be generated and downloaded.");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-5 pt-5">
      <ReportsPageHeader />
      <ExportFileOptions
        handleExportPDF={handleExportPDF}
        handleExportExcel={handleExportExcel}
      />
      <SummaryCard />
      <SectorPerformance />
      <ReportTypes
        handleExportPDF={handleExportPDF}
        handleExportExcel={handleExportExcel}
      />
      <Toaster />
    </div>
  );
}
