import {
  Search,
  Download,
  Lightbulb,
  Eye,
  MoreVertical,
  Trash2,
} from "lucide-react";

export function ProjectDatabaseManual() {
  return (
    <div className="space-y-8 text-gray-800">
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-1">
          Projects Database
        </h2>
        <p className="text-gray-500 leading-relaxed">
          View all evaluated projects, search and filter them, update project
          statuses, view individual results, export project data, and delete
          projects.
        </p>
      </div>

      {/* Search Bar */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <div className="bg-gray-50/80 px-5 py-4 border-b flex items-center gap-2">
          <Search className="w-4 h-4 text-gray-400" />
          <h3 className="font-semibold text-gray-700 text-sm">Search Bar</h3>
        </div>
        <div className="p-5 text-sm text-gray-600">
          <p>
            Search by <strong>project title</strong>,{" "}
            <strong>company name</strong>, or <strong>sector</strong> in real
            time. Results update as you type.
          </p>
        </div>
      </div>

      {/* Status Count Filters */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <div className="bg-gray-50/80 px-5 py-4 border-b">
          <h3 className="font-semibold text-gray-700 text-sm">
            Status Count Filters
          </h3>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-3">
          <p>
            Four clickable cards at the top of the list, each showing a count of
            projects in that status:
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            {[
              {
                label: "Ongoing",
                color: "bg-blue-50 text-blue-700 border-blue-200",
              },
              {
                label: "Graduated",
                color: "bg-green-50 text-green-700 border-green-200",
              },
              {
                label: "Terminated",
                color: "bg-red-50 text-red-700 border-red-200",
              },
              {
                label: "Withdrawn",
                color: "bg-orange-50 text-orange-700 border-orange-200",
              },
            ].map((s) => (
              <div
                key={s.label}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${s.color} text-sm font-medium`}
              >
                <span className="text-lg font-bold">—</span>
                <span className="text-xs opacity-70">{s.label}</span>
              </div>
            ))}
          </div>
          <ul className="list-disc list-inside space-y-1 pl-2 text-gray-500 text-xs">
            <li>
              Clicking a status card filters the list to only that status.
            </li>
            <li>Clicking the same card again deselects the filter.</li>
          </ul>
        </div>
      </div>

      {/* Export Projects Section */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <div className="bg-gray-50/80 px-5 py-4 border-b flex items-center gap-2">
          <Download className="w-4 h-4 text-gray-400" />
          <h3 className="font-semibold text-gray-700 text-sm">
            Export Projects
          </h3>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-3">
          <p>
            A date range selector with options: <strong>All</strong>,{" "}
            <strong>3M</strong>, <strong>6M</strong>,<strong> 1Y</strong>,{" "}
            <strong>Custom</strong>. Shows a label indicating how many projects
            match (e.g., &ldquo;10 projects (all dates)&rdquo;).
          </p>
          <div className="flex flex-wrap gap-2 mt-1">
            <span className="border border-gray-300 rounded px-3 py-1.5 text-xs text-gray-600">
              Export PDF
            </span>
            <span className="border border-gray-300 rounded px-3 py-1.5 text-xs text-gray-600">
              Export Excel
            </span>
          </div>
          <ul className="list-disc list-inside space-y-1 pl-2 text-gray-500 text-xs mt-2">
            <li>
              Exported data includes: title, company, sector, budget, success
              rate, status label, and project status &mdash;{" "}
              <strong>summary table only</strong>.
            </li>
            <li>
              No recommendations or AI analysis text is included in the bulk
              export.
            </li>
            <li>
              The date range here applies to the <strong>export only</strong>{" "}
              and does not filter the project list display.
            </li>
            <li>
              If no projects match, a message is shown and no file is
              downloaded.
            </li>
          </ul>
        </div>
      </div>

      {/* Project Cards */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <div className="bg-gray-50/80 px-5 py-4 border-b">
          <h3 className="font-semibold text-gray-700 text-sm">Project Cards</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Each evaluated project appears as a card
          </p>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-4">
          <p>Each card displays:</p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>Project title and company name</li>
            <li>Sector tag</li>
            <li>Budget</li>
            <li>Success rate percentage</li>
            <li>Last updated date</li>
            <li>Status label badge (classification)</li>
            <li>
              <strong>Project status badge</strong> (clickable)
            </li>
          </ul>

          {/* Mock card */}
          <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm space-y-3 mt-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-sm text-gray-800">
                  Sample Project Title
                </p>
                <p className="text-xs text-gray-400">Sample Company Name</p>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full border border-green-200 bg-green-50 text-green-700">
                Successful
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
              <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-medium border border-blue-200">
                Sector
              </span>
              <span>Budget: ₱ —</span>
              <span>
                Success Rate: <strong>—%</strong>
              </span>
              <span className="bg-blue-100 text-blue-700 border border-blue-200 px-2 py-0.5 rounded inline-flex items-center gap-1">
                In Progress ▾
              </span>
            </div>
            <p className="text-xs text-gray-400">Last updated: —</p>
            <div className="flex gap-2 mt-1">
              <span className="border rounded px-3 py-1 text-xs text-gray-600 flex items-center gap-1 bg-white">
                <Eye className="w-3 h-3" /> View Details
              </span>
              <span className="border rounded px-3 py-1 text-xs text-gray-600 flex items-center gap-1 bg-white">
                <MoreVertical className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Project Status Badge */}
      <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
        <h3 className="font-semibold text-gray-800 text-sm mb-3">
          Project Status Badge (Clickable)
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          Clicking the status badge on a card opens a dropdown with these
          options:
        </p>
        <div className="flex flex-wrap gap-2 text-xs">
          {["In Progress", "Graduated", "Terminated", "Withdrawn"].map(
            (status) => (
              <span
                key={status}
                className="border border-gray-300 rounded px-3 py-1.5 text-gray-600"
              >
                {status}
              </span>
            )
          )}
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Selecting a new status updates the database and the card badge
          immediately. The status counts at the top also update.
        </p>
      </div>

      {/* Ellipsis Menu + View Details */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
          <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2">
            <Eye className="w-4 h-4 text-gray-400" />
            View Details
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            Navigates to the AI Prediction page showing that project&apos;s
            evaluation results. The project is selected in the shared project
            dropdown.
          </p>
        </div>
        <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
          <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2">
            <MoreVertical className="w-4 h-4 text-gray-400" />
            Ellipsis Menu (⋮)
          </h3>
          <ul className="text-sm text-gray-500 space-y-1.5">
            <li className="flex items-center gap-2">
              <Download className="w-3 h-3 text-gray-400" />{" "}
              <strong>Export</strong> &mdash; exports that single project as a
              full PDF (includes summary, success rate, factors, AI analysis,
              and all recommendations).
            </li>
            <li className="flex items-center gap-2">
              <Trash2 className="w-3 h-3 text-red-400" />{" "}
              <strong>Delete</strong> &mdash; prompts for confirmation, then
              permanently deletes the project, its files, evaluations, and
              recommendations.
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3 text-blue-800 text-sm">
        <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" />
        <span>
          <strong>View Details</strong> selects that project globally &mdash;
          the project selector and the AI Prediction / Recommendations pages
          will all update to reflect your selection.
        </span>
      </div>
    </div>
  );
}
