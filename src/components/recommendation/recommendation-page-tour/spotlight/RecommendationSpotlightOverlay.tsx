import { SPOTLIGHT_PAD } from "@/utils/product-tour";

const DIM_CLASS =
  "fixed z-[100] bg-black/60 pointer-events-auto transition-none";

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

interface RecommendationSpotlightOverlayProps {
  highlightRect: DOMRect | null;
}

/** Recommendation page tour: instant spotlight updates (no 300ms position transition). */
export function RecommendationSpotlightOverlay({
  highlightRect,
}: RecommendationSpotlightOverlayProps) {
  return (
    <>
      {highlightRect ? (
        <>
          <SpotlightFrame rect={highlightRect} />
          <div
            className="fixed z-[106] pointer-events-none transition-none rounded-lg"
            style={{
              left: `${highlightRect.left - SPOTLIGHT_PAD}px`,
              top: `${highlightRect.top - SPOTLIGHT_PAD}px`,
              width: `${highlightRect.width + SPOTLIGHT_PAD * 2}px`,
              height: `${highlightRect.height + SPOTLIGHT_PAD * 2}px`,
              boxShadow:
                "0 0 0 3px #3b82f6, 0 0 20px 8px rgba(59, 130, 246, 0.45)",
              animation:
                "recommendation-tour-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
            }}
            aria-hidden
          />
          <div
            className="fixed inset-0 z-[108] bg-transparent pointer-events-auto"
            aria-hidden
          />
        </>
      ) : (
        <>
          <div
            className="fixed inset-0 z-[100] bg-black/60 pointer-events-auto"
            aria-hidden
          />
          <div
            className="fixed inset-0 z-[108] bg-transparent pointer-events-auto"
            aria-hidden
          />
        </>
      )}
      <style>{`
        @keyframes recommendation-tour-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </>
  );
}
