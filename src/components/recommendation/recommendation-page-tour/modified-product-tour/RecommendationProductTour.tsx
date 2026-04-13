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
import type { ProductTourProps } from "@/types/product-tour";
import {
  TOOLTIP_EST_WIDTH,
  TOOLTIP_EST_HEIGHT,
  getTooltipPositionStyle,
  useClientMounted,
} from "@/utils/product-tour";
import { TourCard } from "@/components/product-tour/tour-card/TourCard";
import { RecommendationSpotlightOverlay } from "@/components/recommendation/recommendation-page-tour/spotlight/RecommendationSpotlightOverlay";

/**
 * Recommendation page tour: uses shared TourCard from product-tour with a local spotlight
 * and layout-synced highlight (shared ProductTour is unchanged).
 */
export function RecommendationProductTour({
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

  useEffect(() => {
    if (steps.length === 0) onComplete();
  }, [steps.length, onComplete]);

  const step = steps[Math.min(currentStep, Math.max(0, steps.length - 1))];

  const updateHighlight = useCallback(() => {
    if (!step) return;
    const element = document.querySelector(step.target);
    const rect = element ? element.getBoundingClientRect() : null;
    queueMicrotask(() => {
      setHighlightRect(rect);
    });
  }, [step]);

  useLayoutEffect(() => {
    if (!mounted || !step) return;
    onStepChange?.(currentStep, step.id, false);
    updateHighlight();
  }, [currentStep, mounted, onStepChange, step, updateHighlight]);

  useEffect(() => {
    window.addEventListener("resize", updateHighlight);
    window.addEventListener("scroll", updateHighlight, true);
    return () => {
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

  const finishTour = useCallback(() => {
    if (!step) return;
    if (storageKey) localStorage.setItem(storageKey, "true");
    onStepChange?.(currentStep, step.id, true);
    onComplete();
  }, [storageKey, onComplete, onStepChange, currentStep, step]);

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
      step?.position ?? "bottom",
      vw,
      vh,
      tooltipSize.width,
      tooltipSize.height
    );
  }, [highlightRect, step?.position, tooltipSize.width, tooltipSize.height]);

  if (!mounted || !step) return null;

  return createPortal(
    <>
      <RecommendationSpotlightOverlay highlightRect={highlightRect} />
      <TourCard
        step={step}
        currentStep={currentStep}
        totalSteps={steps.length}
        progress={progress}
        tooltipStyle={tooltipStyle}
        tooltipPanelRef={tooltipPanelRef}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onSkip={finishTour}
      />
    </>,
    document.body
  );
}
