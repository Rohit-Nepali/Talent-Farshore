"use client";

/** Jumps to the top and restarts every CSS animation on the page. */
function replayIntro() {
  window.scrollTo({ top: 0, behavior: "instant" });
  document.getAnimations().forEach((animation) => {
    animation.cancel();
    animation.play();
  });
}

export function ReplayIntroButton() {
  return (
    <button type="button" className="btn btn-ghost cta-replay" onClick={replayIntro}>
      Replay intro
    </button>
  );
}
