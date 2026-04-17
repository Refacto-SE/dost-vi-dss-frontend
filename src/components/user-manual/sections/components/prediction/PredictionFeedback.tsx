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
              <strong>Step 1</strong> &mdash; &ldquo;Do you agree with this
              prediction?&rdquo;
            </p>
            <div className="pl-4 space-y-1">
              <p>
                • <strong>&ldquo;Yes, I agree&rdquo;</strong> &mdash; records
                agreement as a positive training signal. No notes field shown.
                Submit to confirm.
              </p>
              <p>
                • <strong>&ldquo;No, I don&rsquo;t agree&rdquo;</strong> &mdash;
                shows each section with its current classification and a
                dropdown to suggest an estimated classification (High, Medium,
                or Low). All sections are optional. An optional notes field is
                shown below.
              </p>
            </div>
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
