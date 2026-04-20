import {
  UploadCloud,
  FileText,
  AlertCircle,
  Lightbulb,
  Loader2,
} from "lucide-react";

export function UploadProjectManual() {
  return (
    <div className="space-y-8 text-gray-800">
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-1">
          Upload Proposal
        </h2>
        <p className="text-gray-500 leading-relaxed">
          This page allows you to upload the two required documents for a new
          project evaluation. Both files must be present and valid before
          submission is enabled.
        </p>
      </div>

      {/* Required Documents */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-5 py-4 border-b flex items-center gap-2">
          <FileText className="w-4 h-4 text-blue-600" />
          <div>
            <h3 className="font-semibold text-gray-700 text-sm">
              Required Documents
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Upload both files to start AI evaluation
            </p>
          </div>
        </div>
        <div className="p-5 space-y-5 text-sm text-gray-600">
          {/* File 1 */}
          <div>
            <p className="font-medium text-gray-800 mb-2">
              1. Project Proposal{" "}
              <span className="text-gray-400 font-normal">(PDF / DOCX)</span>
            </p>
            <div className="border-2 border-dashed border-gray-200 rounded-lg bg-gray-50 flex flex-col items-center justify-center py-6 gap-2 text-gray-400">
              <UploadCloud className="w-8 h-8" />
              <span className="text-sm">Choose File</span>
            </div>
            <p className="mt-2 text-gray-500">
              The official SETUP project proposal document. This is parsed by
              the AI engine to extract project details, financial data, and
              technical specifications.
            </p>
          </div>
          {/* File 2 */}
          <div>
            <p className="font-medium text-gray-800 mb-2">
              2. TNA Report{" "}
              <span className="text-gray-400 font-normal">(PDF / DOCX)</span>
            </p>
            <div className="border-2 border-dashed border-gray-200 rounded-lg bg-gray-50 flex flex-col items-center justify-center py-6 gap-2 text-gray-400">
              <UploadCloud className="w-8 h-8" />
              <span className="text-sm">Choose File</span>
            </div>
            <p className="mt-2 text-gray-500">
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
      <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
        <h3 className="font-semibold text-gray-800 text-sm mb-3">
          Submission Flow
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">
          Once both files are selected and valid, click the{" "}
          <strong className="text-blue-700">Submit for AI Analysis</strong>{" "}
          button. The system processes the submission in two stages:
        </p>
        <div className="space-y-3">
          <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-3 border border-gray-100">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold text-xs shrink-0">
              1
            </div>
            <div>
              <p className="font-medium text-gray-700 text-sm flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 text-blue-500" /> Uploading
                files&hellip;
              </p>
              <p className="text-xs text-gray-500">
                Files are sent to the backend.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-3 border border-gray-100">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold text-xs shrink-0">
              2
            </div>
            <div>
              <p className="font-medium text-gray-700 text-sm flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 text-blue-500" /> Evaluating
                project&hellip;
              </p>
              <p className="text-xs text-gray-500">
                The backend sends the files to the ML service for evaluation.
              </p>
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-4">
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
