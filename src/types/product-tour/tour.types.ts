export type TourTooltipPosition = "bottom" | "left" | "top";

export interface TourStep {
  id: string;
  title: string;
  description: string;
  target: string;
  position: TourTooltipPosition;
}

export interface ProductTourProps {
  steps: TourStep[];
  onComplete: () => void;

  onStepChange?: (
    stepIndex: number,
    stepId: string,
    isComplete: boolean
  ) => void;
  // localStorage key to mark the tour as seen when finished.
  storageKey?: string;
  // Measure highlight before paint, retry until the target exists, and follow resize.
  eagerTargetMeasurement?: boolean;
  // When false, the blue spotlight ring snaps to the target instead of animating position/size.
  highlightRingTransition?: boolean;
}
