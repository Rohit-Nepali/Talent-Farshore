/** Round photo centred on (x, y). */
export function Portrait({ src, x, y, radius }: { src: string; x: number; y: number; radius: number }) {
  return (
    <image
      href={src}
      x={x - radius}
      y={y - radius}
      width={radius * 2}
      height={radius * 2}
      preserveAspectRatio="xMidYMin slice"
      style={{ clipPath: "circle(50%)" }}
    />
  );
}
