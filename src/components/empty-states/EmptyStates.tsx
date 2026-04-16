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
    <Card className="relative overflow-hidden border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blue-200/70 to-transparent" />
      <CardContent className="flex flex-col items-center justify-center px-6 py-16">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 shadow-sm">
          <FolderOpen className="h-9 w-9 text-[#0033A0]" />
        </div>

        <h3 className="mb-3 text-2xl font-semibold tracking-tight text-slate-900">
          No evaluated projects yet
        </h3>
        <p className="max-w-xl text-center text-slate-600">
          Upload a proposal and TNA report to unlock AI evaluation, success
          predictions, and recommendations.
        </p>

        <Link href="/upload-project" className="mt-6">
          <Button
            size="lg"
            className="cursor-pointer gap-2 rounded-lg bg-[#0033A0] shadow-sm transition-colors hover:bg-[#0033A0]/90"
          >
            <FileUp className="h-4 w-4" />
            Upload Project
          </Button>
        </Link>

        <div className="mt-8 grid w-full max-w-2xl grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-4 text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
              <Brain className="h-5 w-5 text-[#0033A0]" />
            </div>
            <p className="text-xs font-medium text-slate-700">AI analysis</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-4 text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 ring-1 ring-amber-100">
              <Lightbulb className="h-5 w-5 text-amber-600" />
            </div>
            <p className="text-xs font-medium text-slate-700">Predictions</p>
            <p className="text-xs font-medium text-slate-700">Predictions</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-4 text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100">
              <ClipboardList className="h-5 w-5 text-emerald-600" />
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
    <Card className="relative overflow-hidden border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-slate-200 to-transparent" />
      <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
          <FolderOpen className="h-9 w-9 text-slate-600" />
        </div>

        <h3 className="mb-3 text-2xl font-semibold tracking-tight text-slate-900">
          Select a project to view details
        </h3>
        <p className="max-w-md text-slate-600">
          Pick a project above to see its AI evaluation, summary, and
          recommendations.
        </p>
      </CardContent>
    </Card>
  );
}
