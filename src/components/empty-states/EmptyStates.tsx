import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FolderOpen,
  Upload,
  Sparkles,
  Brain,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";

export function NoProjectsEmptyState() {
  return (
    <Card className="border-0 shadow-none bg-linear-to-br from-blue-50 to-red-50">
      <CardContent className="flex flex-col items-center justify-center py-20 px-6">
        {/* Hero Icon with Badge - PH Flag Colors */}
        <div className="relative mb-6">
          <div className="w-20 h-20 bg-linear-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg">
            <FolderOpen className="w-10 h-10 text-white" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-md">
            <Sparkles className="w-5 h-5 text-yellow-900" />
          </div>
        </div>

        {/* Heading & Description */}
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          No Evaluated Projects Yet
        </h3>
        <p className="text-gray-600 text-center max-w-md mb-2">
          Get started by uploading your project proposal and TNA report.
        </p>
        <p className="text-sm text-gray-500 text-center max-w-md mb-6">
          Our AI will analyze feasibility, generate success predictions, and
          provide actionable recommendations.
        </p>

        {/* Primary CTA */}
        <Link href="/upload-project">
          <Button
            size="lg"
            className="gap-2 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Upload Your First Project
          </Button>
        </Link>

        {/* Feature Icons - PH Flag Colors */}
        <div className="mt-8 grid grid-cols-3 gap-6 max-w-xl">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Brain className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-xs font-medium text-gray-700">AI Analysis</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Sparkles className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-xs font-medium text-gray-700">Predictions</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <MessageSquare className="w-6 h-6 text-yellow-700" />
            </div>
            <p className="text-xs font-medium text-gray-700">Recommendations</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function NoProjectsInDropdown() {
  return (
    <div className="px-3 py-6 text-center">
      <FolderOpen className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
      <p className="text-sm font-medium text-foreground mb-1">
        No evaluated projects yet
      </p>
      <p className="text-xs text-muted-foreground mb-3">
        Upload a project to get started
      </p>
      <Link
        href="/upload-project"
        className="inline-flex items-center gap-2 text-xs text-primary hover:underline cursor-pointer"
      >
        <Upload className="w-3 h-3" />
        Upload Project
      </Link>
    </div>
  );
}

export function NoProjectSelectedState() {
  return (
    <Card className="border-0 shadow-none bg-linear-to-br from-slate-50 to-gray-100/50">
      <CardContent className="flex flex-col items-center justify-center py-20 px-6">
        {/* Icon */}
        <div className="relative mb-6">
          <div className="w-20 h-20 bg-linear-to-br from-gray-400 to-gray-500 rounded-2xl flex items-center justify-center shadow-lg">
            <FolderOpen className="w-10 h-10 text-white" />
          </div>
        </div>

        {/* Heading & Description */}
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          No Evaluated Projects Yet
        </h3>
        <p className="text-gray-600 text-center max-w-md mb-6">
          Upload your project proposal and TNA report to get AI-generated
          predictions and insights.
        </p>

        {/* CTA */}
        <Button size="lg" className="gap-2 shadow-md cursor-pointer" asChild>
          <Link href="/upload-project">
            <Upload className="w-4 h-4" />
            Upload Project
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
