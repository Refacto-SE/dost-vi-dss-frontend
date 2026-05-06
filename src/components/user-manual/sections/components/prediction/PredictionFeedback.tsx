import { MessageSquare } from "lucide-react";

export function PredictionFeedback() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-2 border-b bg-slate-50/80 px-5 py-4">
        <MessageSquare className="h-4 w-4 text-slate-400" />
        <h3 className="text-sm font-semibold text-slate-700">
          Evaluator Feedback
        </h3>
      </div>
      <div className="space-y-4 p-5 text-sm text-slate-600">
        <p>
          At the bottom of the page is a{" "}
          <strong>&ldquo;Give Feedback&rdquo;</strong> button that opens the
          Prediction Feedback modal.
        </p>
        <div className="space-y-3 rounded-lg border border-slate-100 bg-slate-50 p-4 text-xs text-slate-600">
          <p className="text-sm font-semibold text-slate-700">
            Prediction Feedback Modal
          </p>
          <div className="space-y-2">
            <p>
              <strong>Quick feedback</strong> &mdash; choose whether the
              prediction looks right.
            </p>
            <div className="pl-4 space-y-1">
              <p>
                • <strong>Helpful</strong> &mdash; records agreement as a
                positive training signal. No notes field is shown.
              </p>
              <p>
                • <strong>Not helpful</strong> &mdash; opens the detailed form,
                where each section can be relabeled with a dropdown and an
                optional notes field appears below.
              </p>
            </div>
            <p>
              The detailed form is titled{" "}
              <strong>&ldquo;Tell us what changed&rdquo;</strong>
              and only the sections that need a different label should be
              updated.
            </p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 mt-2">
            Feedback is{" "}
            <strong>queued for the next automatic retraining batch</strong>. It
            does <strong>not</strong> change the current evaluation result or
            trigger immediate re-evaluation.
          </div>
        </div>
      </div>
    </div>
  );
}
