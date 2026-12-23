export function Tick({ x, y, progress }: { x: number; y: number; progress: number }) {
  return (
    <path
      d={`M${x} ${y}l7 7 14-15`}
      fill="none"
      stroke="#2f9e6e"
      strokeWidth="4"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset={1 - progress}
      opacity={progress ? 1 : 0}
    />
  );
}
