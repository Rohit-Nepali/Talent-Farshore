/**
 * Cross-section events, mirroring the decoupled CustomEvents of the source
 * site (js/site.js): the nav/footer announce a service choice, profile
 * cards announce a booking prefill, and "#join" links ask the specialists
 * modal to open. Components stay independent of each other; the page
 * composition only needs these three channels.
 */

export const SELECT_SERVICE_EVENT = "farshore:select-service";
export const PREFILL_ROLE_EVENT = "farshore:prefill-role";
export const OPEN_JOIN_EVENT = "farshore:open-join";

export function dispatchSelectService(index: number): void {
  window.dispatchEvent(
    new CustomEvent<number>(SELECT_SERVICE_EVENT, { detail: index }),
  );
}

export function dispatchPrefillRole(role: string): void {
  window.dispatchEvent(
    new CustomEvent<string>(PREFILL_ROLE_EVENT, { detail: role }),
  );
}

export function dispatchOpenJoin(): void {
  window.dispatchEvent(new CustomEvent(OPEN_JOIN_EVENT));
}

/** Subscribe to a farshore event; returns the unsubscribe function. */
export function onFarshoreEvent<T>(
  type: string,
  handler: (detail: T) => void,
): () => void {
  const listener = (event: Event) =>
    handler((event as CustomEvent<T>).detail);
  window.addEventListener(type, listener);
  return () => window.removeEventListener(type, listener);
}
