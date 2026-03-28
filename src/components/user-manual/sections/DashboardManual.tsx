import {
  Clock,
  BarChart2,
  TrendingUp,
  List,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";

export function DashboardManual() {
  return (
    <div className="space-y-8 text-gray-800">
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-1">Dashboard</h2>
        <p className="text-gray-500 leading-relaxed">
          The Dashboard provides a high-level overview of all evaluated
          projects, success trends, sector performance, and recent evaluation
          activity. All filtering (by date range and sector) happens entirely on
          the frontend using data already loaded &mdash; no additional API calls
          are made when you change filters.
        </p>
      </div>

      {/* Date Range Filter */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-5 py-4 border-b flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <h3 className="font-semibold text-gray-700 text-sm">
            Date Range Filter
          </h3>
        </div>
        <div className="p-5 space-y-3 text-sm text-gray-600">
          <p>
            At the top of the page is a period selector. Selecting a range
            filters <strong>all widgets on the page</strong> to show only
            projects evaluated within that period.
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            {["All", "30 Days", "3 Months", "6 Months", "1 Year", "Custom"].map(
              (label) => (
                <span
                  key={label}
                  className={`px-3 py-1 rounded-full text-xs border font-medium ${
                    label === "All"
                      ? "bg-blue-700 text-white border-blue-700"
                      : "bg-white text-gray-600 border-gray-300"
                  }`}
                >
                  {label}
                </span>
              )
            )}
          </div>
          <p className="text-gray-500 text-xs">
            <strong>All</strong> is selected by default.
          </p>
        </div>
      </div>

      {/* Sector Performance */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-5 py-4 border-b flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-gray-400" />
          <h3 className="font-semibold text-gray-700 text-sm">
            Sector Performance
          </h3>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-3">
          <p>
            Displays a <strong>card for each sector</strong> present in the
            loaded data. Each card shows the sector name, average success rate,
            and project count.
          </p>
          <ul className="list-disc list-inside space-y-1 pl-2 text-gray-500">
            <li>
              Clicking a sector card filters all dashboard widgets to show only
              data from that sector.
            </li>
            <li>The selected card is visually highlighted.</li>
            <li>
              Clicking the same sector again deselects it and restores
              unfiltered data.
            </li>
            <li>
              The sector filter and date range filter can be active at the same
              time &mdash; widgets show only data matching both.
            </li>
          </ul>
        </div>
      </div>

      {/* KPI Cards */}
      <div>
        <h3 className="text-base font-semibold text-gray-800 mb-3">
          Key Statistics
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
              Overall Success Rate
            </p>
            <p className="text-2xl font-bold text-gray-900">—%</p>
            <p className="text-sm text-gray-500 mt-2">
              The percentage of projects that meet the{" "}
              <strong>High Success</strong> classification threshold. Updates
              when filters change.
            </p>
          </div>
          <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
              Total Projects
            </p>
            <p className="text-2xl font-bold text-gray-900">—</p>
            <p className="text-sm text-gray-500 mt-2">
              The count of evaluated projects matching the current filter.
              Updates when filters change.
            </p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
          <h4 className="font-semibold text-gray-700 text-sm mb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-gray-400" />
            Success Rate Trend Chart
          </h4>
          <p className="text-sm text-gray-500 leading-relaxed">
            A line chart plotting the success rate over time. Use the view
            toggle to switch between
            <strong> Auto</strong>, <strong>Monthly</strong>,{" "}
            <strong>Quarterly</strong>, or <strong>Yearly</strong> granularity.
          </p>
          <p className="text-xs text-gray-400 mt-2">
            <strong>Auto</strong> is selected by default and automatically picks
            the most readable granularity based on how many data points exist.
          </p>
        </div>
        <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
          <h4 className="font-semibold text-gray-700 text-sm mb-2 flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-gray-400" />
            Top Success Factors Chart
          </h4>
          <p className="text-sm text-gray-500 leading-relaxed">
            A horizontal bar chart showing the average score per section factor
            across all projects matching the current filter.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500 mt-3">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-green-500 inline-block" />{" "}
              High
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-yellow-400 inline-block" />{" "}
              Medium
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-red-500 inline-block" />{" "}
              Low
            </span>
          </div>
        </div>
      </div>

      {/* Recent Evaluations */}
      <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
        <h4 className="font-semibold text-gray-700 text-sm mb-3 flex items-center gap-2">
          <List className="w-4 h-4 text-gray-400" />
          Recent Evaluations
        </h4>
        <p className="text-sm text-gray-500 leading-relaxed mb-3">
          Displays the <strong>5 most recent evaluations</strong> regardless of
          active filters. Each item shows the project title, company name,
          evaluation date, success rate, and status label.
        </p>
        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800 flex items-start gap-2">
          <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Click any entry in the Recent Evaluations list to navigate directly
            to the AI Prediction page for that project.
          </span>
        </div>
      </div>

      {/* Admin-only Model Status */}
      <div className="border border-amber-200 bg-amber-50 rounded-xl p-5">
        <h4 className="font-semibold text-amber-900 text-sm mb-2 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-600" />
          Model Status Section{" "}
          <span className="text-xs font-normal bg-amber-200 text-amber-800 px-2 py-0.5 rounded-full">
            Admin only
          </span>
        </h4>
        <p className="text-sm text-amber-800 leading-relaxed">
          Only visible to admins. Shows the current model version, last
          retrained date, training samples count, and pending feedback entries
          count. This section is <strong>read-only</strong> — no actions are
          available.
        </p>
      </div>
    </div>
  );
}
