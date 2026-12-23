/** Full-screen layers that slide away on page load (see "Page intro" in globals.css). */
export function IntroLayers() {
  return (
    <div aria-hidden="true">
      <div className="intro-layer intro-layer-1" />
      <div className="intro-layer intro-layer-2" />
      <div className="intro-layer intro-layer-3" />
    </div>
  );
}
