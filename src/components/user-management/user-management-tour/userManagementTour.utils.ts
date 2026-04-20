const FIRST_STEP_TARGET = '[data-tour="add-user-button"]';

export function waitForWindowLoad(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  if (document.readyState === "complete") return Promise.resolve();
  return new Promise((resolve) => {
    window.addEventListener("load", () => resolve(), { once: true });
  });
}

export function getFirstTourTargetRect(): DOMRect | null {
  const el = document.querySelector<HTMLElement>(FIRST_STEP_TARGET);
  if (!el) return null;
  return el.getBoundingClientRect();
}

/**
 * Temporarily strips `data-tour` from ellipsis buttons that do NOT belong to a
 * "normal" user (active / deactivated). This guarantees that both the tour
 * highlight and the menu-sync hook (`useTourSyncedUserActionsMenu`) resolve to
 * the same eligible button via `querySelector('[data-tour="user-actions"]')`.
 *
 * Returns a cleanup that restores the demoted attributes, or `null` when no
 * eligible target could be found at all.
 */
export function promoteEligibleUserActions(): {
  cleanup: (() => void) | null;
  found: boolean;
} {
  const cards = document.querySelectorAll<HTMLElement>(
    '[data-tour="user-card"]'
  );
  const demoted: HTMLElement[] = [];
  let found = false;

  for (const card of cards) {
    const btn = card.querySelector<HTMLElement>('[data-tour="user-actions"]');
    if (!btn) continue;

    const text = card.textContent ?? "";
    const hasFullMenu =
      !text.includes("expired verification") &&
      !text.includes("pending verification");

    if (hasFullMenu) {
      found = true;
    } else {
      btn.removeAttribute("data-tour");
      demoted.push(btn);
    }
  }

  if (!found) {
    for (const btn of demoted) {
      btn.setAttribute("data-tour", "user-actions");
    }
    return { cleanup: null, found: false };
  }

  return {
    cleanup: () => {
      for (const btn of demoted) {
        btn.setAttribute("data-tour", "user-actions");
      }
    },
    found: true,
  };
}
