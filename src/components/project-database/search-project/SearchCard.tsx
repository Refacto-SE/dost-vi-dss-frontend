import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  ExportPopover,
  DateRangeOption,
} from "@/components/project-database/project-list/export-popover";
import { toast } from "sonner";

interface SearchCardProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  totalProjects?: number;
}

export function SearchCard({
  searchTerm,
  onSearchChange,
  totalProjects = 0,
}: SearchCardProps) {
  const handleExportPdf = (range: DateRangeOption) => {
    toast.info("Generating PDF...", {
      id: "export-pdf",
      description: `Date range: ${range}`,
    });
    // TODO: Connect to backend export endpoint
  };

  const handleExportExcel = (range: DateRangeOption) => {
    toast.info("Generating Excel...", {
      id: "export-excel",
      description: `Date range: ${range}`,
    });
    // TODO: Connect to backend export endpoint
  };

  return (
    <Card className="bg-linear-to-r from-blue-50 to-red-50 border-blue/20 shadow-md max-w-5xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Search className="w-5 h-5" />
              Search Projects
            </CardTitle>
            <CardDescription className="mt-1.5">
              Find projects by title, company name, or sector
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 items-center">
          <div className="relative flex-1 bg-gray-50 rounded-lg shadow-xs">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>
          <ExportPopover
            totalProjects={totalProjects}
            onExportPdf={handleExportPdf}
            onExportExcel={handleExportExcel}
            isExportingPdf={false}
            isExportingExcel={false}
          />
        </div>
      </CardContent>
    </Card>
  );
}
