type Cleanup = () => void;

/**
 * Runs heavy setup once the page-load wipe has finished so the two don't
 * compete for the main thread. Runs immediately if there is no wipe on screen
 * or it has already animated out (e.g. client-side route changes).
 */
export function afterIntro(run: () => void): Cleanup {
  const layers = Array.from(document.querySelectorAll(".wipe"));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsAnimations = typeof Element.prototype.getAnimations === "function";

  const pending =
    reduced || !supportsAnimations
      ? []
      : layers.flatMap((layer) =>
          layer
            .getAnimations()
            .filter((animation) => animation.playState === "running"),
        );

  let cancelled = false;

  if (pending.length === 0) {
    run();
    return () => {
      cancelled = true;
    };
  }

  const start = () => {
    if (!cancelled) run();
  };

  for (const animation of pending) {
    animation.finished.then(start, start);
  }

  return () => {
    cancelled = true;
  };
}
