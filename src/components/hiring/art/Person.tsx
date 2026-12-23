export function Person({ x, y, color, scale = 1 }: { x: number; y: number; color: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={color}>
      <circle cy="-12" r="11" />
      <path d="M-20 22q20-38 40 0z" />
    </g>
  );
}
