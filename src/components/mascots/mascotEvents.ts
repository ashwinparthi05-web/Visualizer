export type MascotTriggerReason =
  | 'algo-step'
  | 'algo-complete'
  | 'mode-change'
  | 'algo-select'
  | 'theme-switch'
  | 'user-click';

export const MASCOT_EVENT_NAME = 'algoquest:mascot-trigger';

export interface MascotTriggerDetail {
  reason: MascotTriggerReason;
  chanceOverride?: number;
}

/**
 * Lightweight window event bus so algorithm steps, completions, mode switches,
 * and UI interactions can probabilistically invite a single margin mascot
 * without coupling core Algo.Quest logic to the overlay component.
 */
export function emitMascotTrigger(
  reason: MascotTriggerReason,
  chanceOverride?: number
): void {
  if (typeof window === 'undefined' || typeof window.dispatchEvent !== 'function') {
    return;
  }
  const detail: MascotTriggerDetail = { reason, chanceOverride };
  window.dispatchEvent(new CustomEvent<MascotTriggerDetail>(MASCOT_EVENT_NAME, { detail }));
}
