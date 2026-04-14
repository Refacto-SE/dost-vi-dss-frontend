import {
  UploadCloud,
  FileText,
  AlertCircle,
  Lightbulb,
  Loader2,
} from "lucide-react";

export function UploadProjectManual() {
  return (
    <div className="space-y-8 text-slate-800">
    <div className="space-y-8 text-slate-800">
      <div>
        <h2 className="mb-1 text-xl font-semibold text-slate-800">
        <h2 className="mb-1 text-xl font-semibold text-slate-800">
          Upload Proposal
        </h2>
        <p className="leading-relaxed text-slate-600">
        <p className="leading-relaxed text-slate-600">
          This page allows you to upload the two required documents for a new
          project evaluation. Both files must be present and valid before
          submission is enabled.
        </p>
      </div>

      {/* Required Documents */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b bg-slate-50 px-5 py-4">
          <FileText className="h-4 w-4 text-[#0033A0]" />
          <div>
            <h3 className="text-sm font-semibold text-slate-700">
            <h3 className="text-sm font-semibold text-slate-700">
              Required Documents
            </h3>
            <p className="mt-0.5 text-xs text-slate-400">
            <p className="mt-0.5 text-xs text-slate-400">
              Upload both files to start AI evaluation
            </p>
          </div>
        </div>
        <div className="space-y-5 p-5 text-sm text-slate-600">
        <div className="space-y-5 p-5 text-sm text-slate-600">
          {/* File 1 */}
          <div>
            <p className="mb-2 font-medium text-slate-800">
            <p className="mb-2 font-medium text-slate-800">
              1. Project Proposal{" "}
              <span className="font-normal text-slate-400">(PDF / DOCX)</span>
              <span className="font-normal text-slate-400">(PDF / DOCX)</span>
            </p>
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 py-6 text-slate-400">
              <UploadCloud className="h-8 w-8" />
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 py-6 text-slate-400">
              <UploadCloud className="h-8 w-8" />
              <span className="text-sm">Choose File</span>
            </div>
            <p className="mt-2 text-slate-500">
            <p className="mt-2 text-slate-500">
              The official SETUP project proposal document. This is parsed by
              the AI engine to extract project details, financial data, and
              technical specifications.
            </p>
          </div>
          {/* File 2 */}
          <div>
            <p className="mb-2 font-medium text-slate-800">
            <p className="mb-2 font-medium text-slate-800">
              2. TNA Report{" "}
              <span className="font-normal text-slate-400">(PDF / DOCX)</span>
              <span className="font-normal text-slate-400">(PDF / DOCX)</span>
            </p>
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 py-6 text-slate-400">
              <UploadCloud className="h-8 w-8" />
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 py-6 text-slate-400">
              <UploadCloud className="h-8 w-8" />
              <span className="text-sm">Choose File</span>
            </div>
            <p className="mt-2 text-slate-500">
            <p className="mt-2 text-slate-500">
              The Technology Needs Assessment (TNA) report. This supplements the
              proposal and helps the AI evaluate market and technical
              feasibility more accurately.
            </p>
          </div>
        </div>
      </div>

      {/* File Constraints */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex items-start gap-3 text-amber-900">
        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
        <div className="text-sm space-y-1">
          <p className="font-semibold">File Constraints</p>
          <ul className="list-disc list-inside space-y-1 text-amber-800 opacity-90">
            <li>
              Accepted formats: <strong>PDF</strong> and <strong>DOCX</strong>{" "}
              only
            </li>
            <li>
              Maximum size: <strong>35 MB per file</strong>
            </li>
            <li>Both files are required before submission is enabled</li>
            <li>
              Format and size are validated immediately upon file selection
            </li>
          </ul>
        </div>
      </div>

      {/* Submission Flow */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 text-sm font-semibold text-slate-800">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 text-sm font-semibold text-slate-800">
          Submission Flow
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-slate-500">
        <p className="mb-4 text-sm leading-relaxed text-slate-500">
          Once both files are selected and valid, click the{" "}
          <strong className="text-[#0033A0]">Submit for AI Analysis</strong>{" "}
          button. The system processes the submission in two stages:
        </p>
        <div className="space-y-3">
          <div className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#0033A0]">
              1
            </div>
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Loader2 className="h-3.5 w-3.5 text-[#0033A0]" /> Uploading
                files&hellip;
              </p>
              <p className="text-xs text-slate-500">
              <p className="text-xs text-slate-500">
                Files are sent to the backend.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#0033A0]">
              2
            </div>
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Loader2 className="h-3.5 w-3.5 text-[#0033A0]" /> Evaluating
                project&hellip;
              </p>
              <p className="text-xs text-slate-500">
              <p className="text-xs text-slate-500">
                The backend sends the files to the ML service for evaluation.
              </p>
            </div>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-500">
        <p className="mt-4 text-sm text-slate-500">
          When evaluation is complete you are{" "}
          <strong>automatically navigated to the AI Prediction page</strong>{" "}
          showing the new project&apos;s results. If an error occurs at any
          step, an error message is shown and you remain on this page to retry.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3 text-blue-800 text-sm">
        <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" />
        <span>
          Only one project can be submitted per upload session. To evaluate
          additional projects, return to this page and repeat the process.
        </span>
      </div>
    </div>
  );
}
