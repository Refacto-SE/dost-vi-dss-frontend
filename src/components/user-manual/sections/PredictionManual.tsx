import {
  FileText,
  Lightbulb,
  Download,
  UploadCloud,
  Pencil,
} from "lucide-react";
import { PredictionAnalysis } from "./components/prediction/PredictionAnalysis";
import { PredictionFeedback } from "./components/prediction/PredictionFeedback";

export function PredictionManual() {
  return (
    <div className="space-y-8 text-slate-800">
      <div>
        <h2 className="mb-1 text-xl font-semibold text-slate-800">
          AI Prediction
        </h2>
        <p className="leading-relaxed text-slate-600">
          Displays the complete AI evaluation result for a selected project
          &mdash; including the overall success rate, section classifications,
          AI analysis summary, and options to give feedback, export, or navigate
          to recommendations.
        </p>
      </div>

      {/* Project Selector */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b bg-slate-50/80 px-5 py-4">
          <FileText className="h-4 w-4 text-slate-400" />
          <h3 className="text-sm font-semibold text-slate-700">
            Project Selector Dropdown
          </h3>
        </div>
        <div className="space-y-2 p-5 text-sm text-slate-600">
          <p>
            Shows the <strong>5 most recently evaluated projects</strong>. Each
            entry displays the project title, success rate badge, confidence
            badge, and sector.
          </p>
          <p>
            Selecting a different project updates the entire page. The selected
            project is <strong>shared with the Recommendations page</strong>{" "}
            &mdash; switching here also switches there and vice versa.
          </p>
        </div>
      </div>

      {/* Two-column: Summary + Prediction Results */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b bg-slate-50 px-5 py-3">
            <h3 className="text-sm font-semibold text-slate-700">
              Project Summary
            </h3>
            <Pencil className="h-3.5 w-3.5 text-slate-400" />
          </div>
          <div className="space-y-3 p-5 text-sm text-slate-600">
            <p>Displays metadata extracted from the uploaded proposal:</p>
            <ul className="space-y-1.5">
              {[
                "Project Title",
                "Proponent (company name)",
                "Sector",
                "Amount Requested",
                "Analysis Date",
              ].map((field) => (
                <li key={field} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                  <span>{field}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-slate-500">
              All fields <strong>except Analysis Date</strong> are editable by
              clicking directly on the field. Edits save to the database but do{" "}
              <strong>not</strong> trigger a re-evaluation. Purpose: correct
              typos or inaccurate extracted data only.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b bg-slate-50 px-5 py-3">
            <h3 className="text-sm font-semibold text-slate-700">
              Prediction Results
            </h3>
          </div>
          <div className="space-y-3 p-5 text-sm text-slate-600">
            <p>
              A circular gauge showing the overall{" "}
              <strong>Predicted Success Rate</strong> percentage. Below the
              gauge is a classification label:
            </p>
            <div className="flex flex-wrap gap-2 mt-1">
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                Likely Successful
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-50 text-yellow-700 border border-yellow-200">
                Moderate Risk
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-orange-50 text-orange-700 border border-orange-200">
                At Risk
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
                Needs Revision
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              The classification depends on the threshold values configured by
              admins in Settings. Below the gauge, a{" "}
              <strong>Model Confidence</strong> progress bar shows how confident
              the model is in its prediction.
            </p>
          </div>
        </div>
      </div>

      {/* Extracting Analysis and feedback to reduce file size */}
      <PredictionAnalysis />
      <PredictionFeedback />

      {/* Bottom Actions */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 text-sm font-semibold text-slate-800">
          Bottom Action Buttons
        </h3>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="border border-gray-300 rounded px-3 py-1.5 text-gray-600">
            View AI Recommendations
          </span>
          <span className="border border-gray-300 rounded px-3 py-1.5 flex items-center gap-1 text-gray-600">
            <Download className="w-3 h-3" /> Export Full Result
          </span>
          <span className="border border-gray-300 rounded px-3 py-1.5 flex items-center gap-1 text-gray-600">
            <UploadCloud className="w-3 h-3" /> Upload Another Proposal
          </span>
        </div>
        <ul className="mt-4 space-y-1.5 text-sm text-gray-500">
          <li>
            <strong>View AI Recommendations</strong> &mdash; navigates to the
            Recommendations page for the current project.
          </li>
          <li>
            <strong>Export Full Result</strong> &mdash; downloads a PDF
            containing the project summary, success rate, contributing factors,
            AI analysis, and all recommendations.
          </li>
          <li>
            <strong>Upload Another Proposal</strong> &mdash; returns to the
            Upload page.
          </li>
        </ul>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3 text-blue-800 text-sm">
        <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" />
        <span>
          The AI Prediction page is <strong>read-only</strong> (except for
          Project Summary edits and Feedback). Scores are generated
          automatically by the model and cannot be manually adjusted.
        </span>
      </div>
    </div>
  );
}
