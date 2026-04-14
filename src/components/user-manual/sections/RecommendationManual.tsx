import { Download, Pencil, BrainCircuit } from "lucide-react";

const SECTION_FACTORS = [
  "Technical Viability",
  "Financial Viability",
  "Market Potential",
  "Management Capability",
  "Socio-Economic Impact",
  "Environmental and Health Impact & Gender Sensitivity",
];

export function RecommendationManual() {
  return (
    <div className="space-y-8 text-slate-800">
      <div>
        <h2 className="mb-1 text-xl font-semibold text-slate-800">
          Recommendations
        </h2>
        <p className="leading-relaxed text-slate-600">
          Displays AI-generated recommendations per section for the selected
          project. Evaluators can edit recommendations directly, and the AI
          summary is shown automatically when available. There is{" "}
          <strong>no feedback form</strong> on this page &mdash; feedback is
          submitted on the AI Prediction page.
        </p>
      </div>

      {/* Project context bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-2 text-sm font-semibold text-slate-800">
          Project Selector Dropdown
        </h3>
        <p className="text-sm text-slate-600">
          Same behavior as on the AI Prediction page &mdash; shared state. The
          project selected in the dropdown here is always the same as on the AI
          Prediction page. Switching the project on either page updates both.
        </p>
      </div>

      {/* Recommendation Cards */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b bg-slate-50/80 px-5 py-4">
          <h3 className="text-sm font-semibold text-slate-700">
            Recommendation Cards
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            One card per section factor
          </p>
        </div>
        <div className="space-y-4 p-5 text-sm text-slate-600">
          <p>Each card shows:</p>
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li>
              <strong>Section name badge</strong> &mdash; e.g., Technical
              Viability
            </li>
            <li>
              <strong>Impact level badge</strong> &mdash; High Impact, Medium
              Impact, or Low Impact
            </li>
            <li>
              <strong>Recommendation title and description</strong>
            </li>
          </ul>

          <div className="space-y-2 mt-4">
            {SECTION_FACTORS.map((factor) => (
              <div
                key={factor}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3"
              >
                <div className="flex-1 min-w-0">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-slate-500">
                      {factor}
                    </span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
                      High Impact
                    </span>
                  </div>
                  <p className="truncate text-xs text-slate-500">
                    Recommendation description&hellip;
                  </p>
                </div>
                <Pencil className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2 rounded-lg border border-slate-100 bg-slate-50 p-4 text-xs text-slate-600">
            <p className="text-sm font-semibold text-slate-700">
              Expanding &amp; Editing Cards
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>
                Click a card to <strong>expand</strong> it and reveal action
                items in bullet format.
              </li>
              <li>
                Click the <strong>pencil icon</strong> to make the title,
                description, and impact level editable.
              </li>
              <li>
                <strong>Action items</strong> within expanded cards can be
                added, edited, or removed.
              </li>
              <li>
                Changes are saved to the database but do <strong>not</strong>{" "}
                trigger re-evaluation.
              </li>
              <li>
                You can edit existing cards but{" "}
                <strong>cannot create new ones or delete existing cards</strong>
                .
              </li>
            </ul>
            <p className="text-xs text-slate-500">
              Cards with no issues show &ldquo;No recommendation&rdquo; with a
              Low Impact badge.
            </p>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <BrainCircuit className="h-4 w-4 text-[#0033A0]" />
          AI Insights Section
        </h3>
        <p className="text-sm leading-relaxed text-slate-600">
          A generated executive summary of all recommendations for the project.
          It appears automatically below the recommendation cards when AI
          summary content exists.
        </p>
      </div>

      {/* Bottom Actions */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 text-sm font-semibold text-slate-800">
          Bottom Action Buttons
        </h3>
        <div className="flex flex-wrap gap-2 text-xs mb-4">
          <span className="border border-gray-300 rounded px-3 py-1.5 text-gray-600">
            ← Back to Predictions
          </span>
          <span className="border border-gray-300 rounded px-3 py-1.5 flex items-center gap-1 text-gray-600">
            <Download className="w-3 h-3" /> Export Full Result
          </span>
        </div>
        <ul className="space-y-1.5 text-sm text-gray-500">
          <li>
            <strong>Back to Predictions</strong> &mdash; navigates to the AI
            Prediction page maintaining the currently selected project.
          </li>
          <li>
            <strong>Export Full Result</strong> &mdash; downloads a PDF
            containing the project summary, success rate, contributing factors,
            AI analysis, and all recommendations.
          </li>
        </ul>
      </div>
    </div>
  );
}
