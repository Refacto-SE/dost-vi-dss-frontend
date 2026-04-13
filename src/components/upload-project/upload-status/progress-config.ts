export interface EvaluationProgressStage {
  delayMs: number;
  progress: number;
  message: string;
}

export const ESTIMATED_EVALUATION_DURATION = "2-3 minutes";
export const LONG_WAIT_THRESHOLD_MS = 140000;
export const LONG_WAIT_PROGRESS_FLOOR = 98;
export const LONG_WAIT_MESSAGE =
  "Taking longer than expected. We are finalizing your analysis.";

export const EVALUATION_PROGRESS_STAGES: EvaluationProgressStage[] = [
  {
    delayMs: 6500,
    progress: 64,
    message: "Extracting key content from documents...",
  },
  {
    delayMs: 14000,
    progress: 69,
    message: "Classifying proposal sections and context...",
  },
  {
    delayMs: 28000,
    progress: 74,
    message: "Evaluating project feasibility...",
  },
  {
    delayMs: 52500,
    progress: 79,
    message: "Assessing alignment with SETUP objectives...",
  },
  {
    delayMs: 60000,
    progress: 84,
    message: "Reviewing budget and resource requirements...",
  },
  {
    delayMs: 70500,
    progress: 88,
    message: "Checking implementation readiness...",
  },
  {
    delayMs: 85500,
    progress: 92,
    message: "Generating recommendations...",
  },
  {
    delayMs: 110000,
    progress: 95,
    message: "Finalizing analysis results...",
  },
];
