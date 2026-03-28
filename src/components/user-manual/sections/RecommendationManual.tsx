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
    <div className="space-y-8 text-gray-800">
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-1">
          Recommendations
        </h2>
        <p className="text-gray-500 leading-relaxed">
          Displays AI-generated recommendations per section for the selected
          project. Evaluators can edit recommendations directly and generate an
          AI summary. There is <strong>no feedback form</strong> on this page
          &mdash; feedback is submitted on the AI Prediction page.
        </p>
      </div>

      {/* Project context bar */}
      <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
        <h3 className="font-semibold text-gray-800 text-sm mb-2">
          Project Selector Dropdown
        </h3>
        <p className="text-sm text-gray-600">
          Same behavior as on the AI Prediction page &mdash; shared state. The
          project selected in the dropdown here is always the same as on the AI
          Prediction page. Switching the project on either page updates both.
        </p>
      </div>

      {/* Recommendation Cards */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-5 py-4 border-b">
          <h3 className="font-semibold text-gray-700 text-sm">
            Recommendation Cards
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            One card per section factor
          </p>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-4">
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
                className="border border-gray-200 rounded-lg px-4 py-3 bg-white flex items-center justify-between gap-3"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-xs font-medium text-gray-500">
                      {factor}
                    </span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
                      High Impact
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">
                    Recommendation description&hellip;
                  </p>
                </div>
                <Pencil className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              </div>
            ))}
          </div>

          <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 mt-4 text-xs text-gray-600 space-y-2">
            <p className="font-semibold text-gray-700 text-sm">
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
            <p className="text-xs text-gray-500">
              Cards with no issues show &ldquo;No recommendation&rdquo; with a
              Low Impact badge.
            </p>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
        <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-blue-500" />
          AI Insights Section
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          A generated executive summary of all recommendations for the project.
          Produced by clicking the{" "}
          <strong>&ldquo;Generate AI Summary&rdquo;</strong> button. The summary
          is shown below the recommendation cards.
        </p>
      </div>

      {/* Bottom Actions */}
      <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
        <h3 className="font-semibold text-gray-800 text-sm mb-3">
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
