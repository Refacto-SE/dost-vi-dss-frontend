import type { CSSProperties, RefObject } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { TourStep } from "@/types/product-tour";

interface TourCardProps {
  step: TourStep;
  currentStep: number;
  totalSteps: number;
  progress: number;
  tooltipStyle: CSSProperties;
  tooltipPanelRef: RefObject<HTMLDivElement | null>;
  onNext: () => void;
  onPrevious: () => void;
  onSkip: () => void;
}

export function TourCard({
  step,
  currentStep,
  totalSteps,
  progress,
  tooltipStyle,
  tooltipPanelRef,
  onNext,
  onPrevious,
  onSkip,
}: TourCardProps) {
  return (
    <div
      ref={tooltipPanelRef}
      className="fixed z-120 w-[min(100vw-2rem,24rem)] max-w-sm animate-in fade-in slide-in-from-bottom-4 transition-[top,left] duration-200 pointer-events-auto rounded-lg border border-slate-200 bg-white p-5 shadow-2xl"
      style={tooltipStyle}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-base font-bold leading-snug text-slate-900">
          {step.title}
        </h3>
        <span className="shrink-0 text-xs font-medium tabular-nums text-slate-500">
          {currentStep + 1} of {totalSteps}
        </span>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-slate-600">
        {step.description}
      </p>
      <div className="mb-5 h-1 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onSkip}
          className="h-auto px-0 text-slate-600 hover:bg-transparent hover:text-slate-900"
        >
          Skip
        </Button>
        <div className="flex shrink-0 gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onPrevious}
            disabled={currentStep === 0}
            className="border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ChevronLeft className="size-4" /> Previous
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={onNext}
            className="bg-blue-600 px-4 text-white hover:bg-blue-700"
          >
            {currentStep === totalSteps - 1 ? (
              "Finish"
            ) : (
              <>
                {" "}
                Next <ChevronRight className="size-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
