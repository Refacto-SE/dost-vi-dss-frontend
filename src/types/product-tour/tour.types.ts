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
  // When false, the blue spotlight ring snaps to the target instead of animating position/size.
  highlightRingTransition?: boolean;
}
