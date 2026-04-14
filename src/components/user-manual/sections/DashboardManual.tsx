import { Clock, BarChart2, TrendingUp, List, Lightbulb } from "lucide-react";

export function DashboardManual() {
  return (
    <div className="space-y-8 text-slate-800">
      <div>
        <h2 className="mb-1 text-xl font-semibold text-slate-800">Dashboard</h2>
        <p className="leading-relaxed text-slate-600">
          The Dashboard provides a high-level overview of all evaluated
          projects, success trends, sector performance, and recent evaluation
          activity. Date range and sector filters update what is shown across
          the dashboard widgets.
        </p>
      </div>

      {/* Date Range Filter */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b bg-slate-50/80 px-5 py-4">
          <Clock className="h-4 w-4 text-slate-400" />
          <h3 className="text-sm font-semibold text-slate-700">
            Date Range Filter
          </h3>
        </div>
        <div className="space-y-3 p-5 text-sm text-slate-600">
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
                      ? "border-[#0033A0] bg-[#0033A0] text-white"
                      : "border-slate-300 bg-white text-slate-600"
                  }`}
                >
                  {label}
                </span>
              )
            )}
          </div>
          <p className="text-xs text-slate-500">
            <strong>All</strong> is selected by default.
          </p>
        </div>
      </div>

      {/* Sector Performance */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b bg-slate-50/80 px-5 py-4">
          <BarChart2 className="h-4 w-4 text-slate-400" />
          <h3 className="text-sm font-semibold text-slate-700">
            Sector Performance
          </h3>
        </div>
        <div className="space-y-3 p-5 text-sm text-slate-600">
          <p>
            Displays a <strong>card for each sector</strong> present in the
            loaded data. Each card shows the sector name, average success rate,
            and project count.
          </p>
          <ul className="list-inside list-disc space-y-1 pl-2 text-slate-500">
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
        <h3 className="mb-3 text-base font-semibold text-slate-800">
          Key Statistics
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="mb-1 text-xs uppercase tracking-wide text-slate-400">
              Overall Success Rate
            </p>
            <p className="text-2xl font-bold text-slate-900">—%</p>
            <p className="mt-2 text-sm text-slate-500">
              The average predicted success rate of projects matching the
              current filters. Updates when filters change.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="mb-1 text-xs uppercase tracking-wide text-slate-400">
              Total Projects
            </p>
            <p className="text-2xl font-bold text-slate-900">—</p>
            <p className="mt-2 text-sm text-slate-500">
              The count of evaluated projects matching the current filter.
              Updates when filters change.
            </p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <TrendingUp className="h-4 w-4 text-slate-400" />
            Success Rate Trend Chart
          </h4>
          <p className="text-sm leading-relaxed text-slate-500">
            A line chart plotting the success rate over time. Use the view
            toggle to switch between
            <strong> Auto</strong>, <strong>Monthly</strong>,{" "}
            <strong>Quarterly</strong>, or <strong>Yearly</strong> granularity.
          </p>
          <p className="mt-2 text-xs text-slate-400">
            <strong>Auto</strong> is selected by default and automatically picks
            the most readable granularity based on how many data points exist.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <BarChart2 className="h-4 w-4 text-slate-400" />
            Top Success Factors Chart
          </h4>
          <p className="text-sm leading-relaxed text-slate-500">
            A donut chart showing the distribution of section-factor
            classifications (High, Medium, and Low) across all projects matching
            the current filter.
          </p>
          <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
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
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
          <List className="h-4 w-4 text-slate-400" />
          Recent Evaluations
        </h4>
        <p className="mb-3 text-sm leading-relaxed text-slate-500">
          Displays the <strong>5 most recent evaluations</strong> regardless of
          active filters. Each item shows the project title, company name,
          evaluation date, success rate, and status label.
        </p>
        <div className="flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Click any entry in the Recent Evaluations list to navigate directly
            to the AI Prediction page for that project.
          </span>
        </div>
      </div>
    </div>
  );
}
