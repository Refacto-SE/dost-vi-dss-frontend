import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FolderOpen,
  Upload,
  Brain,
  Lightbulb,
  ClipboardList,
  FileUp,
} from "lucide-react";
import Link from "next/link";

export function NoProjectsEmptyState() {
  return (
    <Card className="relative overflow-hidden border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-sm">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blue-200/80 to-transparent" />
      <CardContent className="flex flex-col items-center justify-center px-6 py-20">
        {/* Hero Icon with Badge - PH Flag Colors */}
        <div className="relative mb-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-[1.5rem] bg-linear-to-br from-white via-blue-50 to-red-50 p-1 shadow-[0_12px_30px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/80">
            <div className="flex h-full w-full items-center justify-center rounded-[1.15rem] bg-linear-to-br from-blue-600 to-blue-700 shadow-inner">
              <FolderOpen className="h-10 w-10 text-white" />
            </div>
          </div>
          <div className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full border border-white bg-yellow-300 shadow-sm">
            <Sparkles className="h-4 w-4 text-yellow-900" />
          </div>
        </div>

        {/* Heading & Description */}
        <h3 className="mb-3 text-2xl font-semibold tracking-tight text-slate-900">
          No Evaluated Projects Yet
        </h3>
        <p className="mb-2 max-w-md text-center text-slate-600">
          Get started by uploading your project proposal and TNA report.
        </p>
        <p className="mb-6 max-w-md text-center text-sm text-slate-500">
          Our AI will analyze feasibility, generate success predictions, and
          provide actionable recommendations.
        </p>

        <Link href="/upload-project" className="mt-6">
          <Button
            size="lg"
            className="cursor-pointer gap-2 shadow-sm transition-all duration-200 hover:-translate-y-px hover:shadow-md"
          >
            <FileUp className="h-4 w-4" />
            Upload Project
          </Button>
        </Link>

        {/* Feature Icons - PH Flag Colors */}
        <div className="mt-8 grid max-w-xl grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white/70 px-3 py-4 text-center shadow-sm">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
              <Brain className="h-6 w-6 text-blue-600" />
            </div>
            <p className="text-xs font-medium text-slate-700">AI Analysis</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white/70 px-3 py-4 text-center shadow-sm">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 ring-1 ring-red-100">
              <Sparkles className="h-6 w-6 text-red-600" />
            </div>
            <p className="text-xs font-medium text-slate-700">Predictions</p>
            <p className="text-xs font-medium text-slate-700">Predictions</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white/70 px-3 py-4 text-center shadow-sm">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-50 ring-1 ring-yellow-100">
              <MessageSquare className="h-6 w-6 text-yellow-700" />
            </div>
            <p className="text-xs font-medium text-slate-700">
              Recommendations
            </p>
            <p className="text-xs font-medium text-slate-700">
              Recommendations
            </p>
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
    <Card className="relative overflow-hidden border border-dashed border-slate-200/90 bg-slate-50/70 shadow-sm backdrop-blur-sm">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-slate-200 to-transparent" />
      <CardContent className="flex flex-col items-center justify-center px-6 py-20">
        {/* Icon */}
        <div className="relative mb-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-[1.5rem] bg-linear-to-br from-white to-slate-100 p-1 shadow-[0_12px_30px_rgba(15,23,42,0.07)] ring-1 ring-slate-200/80">
            <div className="flex h-full w-full items-center justify-center rounded-[1.15rem] bg-linear-to-br from-slate-500 to-slate-600 shadow-inner">
              <FolderOpen className="h-10 w-10 text-white" />
            </div>
          </div>
        </div>

        {/* Heading & Description */}
        <h3 className="mb-3 text-2xl font-semibold tracking-tight text-slate-900">
          Select a Project to View Details
        </h3>
        <p className="mb-6 max-w-md text-center text-slate-600">
          Choose a project from the dropdown above to view AI predictions,
          analysis, and recommendations.
        </p>
      </CardContent>
    </Card>
  );
}
