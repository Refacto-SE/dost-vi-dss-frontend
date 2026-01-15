"use client";

import {
  ExportFileOptions,
  ReportsPageHeader,
  ReportTypes,
  SectorPerformance,
  SummaryCard,
} from "./reports-page-components";

export function ReportsPageInterface() {
  const handleExportPDF = () => {
    alert("PDF report will be generated and downloaded.");
  };

  const handleExportExcel = () => {
    alert("Excel dataset will be generated and downloaded.");
  };

  return (
    <div className="space-y-6">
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
    </div>
  );
}
