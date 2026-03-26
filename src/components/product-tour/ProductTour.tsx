"use client";

import {
  useState,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useCallback,
} from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductTourProps } from "@/types/product-tour";
import {
  SPOTLIGHT_PAD,
  TOOLTIP_EST_WIDTH,
  TOOLTIP_EST_HEIGHT,
  getTooltipPositionStyle,
  useClientMounted,
} from "@/utils/product-tour";

const DIM_CLASS =
  "fixed z-100 bg-black/60 pointer-events-auto transition-all duration-300";

function SpotlightFrame({ rect }: { rect: DOMRect }) {
  const t = Math.max(0, rect.top - SPOTLIGHT_PAD);
  const l = Math.max(0, rect.left - SPOTLIGHT_PAD);
  const r = Math.min(window.innerWidth, rect.right + SPOTLIGHT_PAD);
  const b = Math.min(window.innerHeight, rect.bottom + SPOTLIGHT_PAD);
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  return (
    <>
      <div
        className={DIM_CLASS}
        style={{ top: 0, left: 0, width: vw, height: t }}
        aria-hidden
      />
      <div
        className={DIM_CLASS}
        style={{ top: b, left: 0, width: vw, height: Math.max(0, vh - b) }}
        aria-hidden
      />
      <div
        className={DIM_CLASS}
        style={{ top: t, left: 0, width: l, height: Math.max(0, b - t) }}
        aria-hidden
      />
      <div
        className={DIM_CLASS}
        style={{
          top: t,
          left: r,
          width: Math.max(0, vw - r),
          height: Math.max(0, b - t),
        }}
        aria-hidden
      />
    </>
  );
}

export function ProductTour({
  steps,
  onComplete,
  onStepChange,
  storageKey,
}: ProductTourProps) {
  const mounted = useClientMounted();
  const [currentStep, setCurrentStep] = useState(0);
  const [highlightRect, setHighlightRect] = useState<DOMRect | null>(null);
  const tooltipPanelRef = useRef<HTMLDivElement>(null);
  const [tooltipSize, setTooltipSize] = useState({
    width: TOOLTIP_EST_WIDTH,
    height: TOOLTIP_EST_HEIGHT,
  });

  const step = steps[currentStep];

  const updateHighlight = useCallback(() => {
    const element = document.querySelector(steps[currentStep].target);
    setHighlightRect(element ? element.getBoundingClientRect() : null);
  }, [currentStep, steps]);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      updateHighlight();
    });
    window.addEventListener("resize", updateHighlight);
    window.addEventListener("scroll", updateHighlight, true);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updateHighlight);
      window.removeEventListener("scroll", updateHighlight, true);
    };
  }, [updateHighlight]);

  useLayoutEffect(() => {
    if (!mounted) return;
    const el = tooltipPanelRef.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    if (width > 0 && height > 0) {
      setTooltipSize((prev) =>
        prev.width === width && prev.height === height
          ? prev
          : { width, height }
      );
    }
  }, [mounted, currentStep, highlightRect]);

  useEffect(() => {
    if (!mounted) return;
    onStepChange?.(currentStep, step.id, false);
  }, [currentStep, mounted]);

  const finishTour = useCallback(() => {
    if (storageKey) localStorage.setItem(storageKey, "true");
    onStepChange?.(currentStep, step.id, true);
    onComplete();
  }, [storageKey, onComplete, onStepChange, currentStep, step.id]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
    else finishTour();
  };
  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  const tooltipStyle = useMemo(() => {
    const vw =
      typeof window !== "undefined" ? window.innerWidth : TOOLTIP_EST_WIDTH;
    const vh =
      typeof window !== "undefined" ? window.innerHeight : TOOLTIP_EST_HEIGHT;
    return getTooltipPositionStyle(
      highlightRect,
      step.position,
      vw,
      vh,
      tooltipSize.width,
      tooltipSize.height
    );
  }, [highlightRect, step.position, tooltipSize.width, tooltipSize.height]);

  if (!mounted) return null;

  return createPortal(
    <>
      {highlightRect ? (
        <>
          <SpotlightFrame rect={highlightRect} />
          <div
            className="fixed z-106 pointer-events-none transition-all duration-300 rounded-lg"
            style={{
              left: `${highlightRect.left - SPOTLIGHT_PAD}px`,
              top: `${highlightRect.top - SPOTLIGHT_PAD}px`,
              width: `${highlightRect.width + SPOTLIGHT_PAD * 2}px`,
              height: `${highlightRect.height + SPOTLIGHT_PAD * 2}px`,
              boxShadow:
                "0 0 0 3px #3b82f6, 0 0 20px 8px rgba(59, 130, 246, 0.45)",
              animation:
                "product-tour-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
            }}
            aria-hidden
          />
          <div
            className="fixed inset-0 z-108 bg-transparent pointer-events-auto"
            aria-hidden
          />
        </>
      ) : (
        <>
          <div
            className="fixed inset-0 z-100 bg-black/60 transition-opacity duration-300 pointer-events-auto"
            aria-hidden
          />
          <div
            className="fixed inset-0 z-108 bg-transparent pointer-events-auto"
            aria-hidden
          />
        </>
      )}

      {/* Tour card */}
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
            {currentStep + 1} of {steps.length}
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
            onClick={finishTour}
            className="h-auto px-0 text-slate-600 hover:bg-transparent hover:text-slate-900"
          >
            Skip
          </Button>
          <div className="flex shrink-0 gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft className="size-4" /> Previous
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleNext}
              className="bg-blue-600 px-4 text-white hover:bg-blue-700"
            >
              {currentStep === steps.length - 1 ? (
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

      <style>{`
        @keyframes product-tour-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </>,
    document.body
  );
}
