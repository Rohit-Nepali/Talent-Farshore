export function CaseArrows({ onPrevious, onNext }: { onPrevious: () => void; onNext: () => void }) {
  return (
    <div className="case-arrows">
      <button type="button" aria-label="Previous story" onClick={onPrevious}>←</button>
      <button type="button" aria-label="Next story" onClick={onNext}>→</button>
    </div>
  );
}
