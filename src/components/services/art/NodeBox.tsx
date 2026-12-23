interface NodeBoxProps { x: number; y: number; width: number; height: number; label?: string }

export function NodeBox({ x, y, width, height, label }: NodeBoxProps) {
  return (
    <>
      <rect x={x} y={y} width={width} height={height} rx="4" fill="#14305a" stroke="#00bfe3" strokeWidth="2" />
      {label && <NodeLabel x={x + width / 2} y={y + 21} text={label} />}
    </>
  );
}

export function NodeLabel({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
      {text}
    </text>
  );
}
