export interface SectorOption {
  value: string;
  shortLabel: string;
  fullLabel: string;
}

/**
 * Builds the full list of selectable sector options for a given current value.
 * If the current value does not match any known option (e.g. incorrectly
 * extracted by the AI), a fallback entry is prepended so the user can still
 * see and replace it.
 */
export function buildSectorOptions(
  knownOptions: readonly SectorOption[],
  currentValue: string
): SectorOption[] {
  const normalized = currentValue.trim();
  const hasMatch = knownOptions.some((option) => option.value === normalized);

  if (!normalized || hasMatch) return [...knownOptions];

  const fallback: SectorOption = {
    value: normalized,
    fullLabel: normalized,
    shortLabel:
      normalized.length > 28 ? `${normalized.slice(0, 28)}...` : normalized,
  };

  return [fallback, ...knownOptions];
}
