interface FaceProps {
  x: number;
  y: number;
  radius: number;
  /** Position among all faces on the page; spreads the chosen photos across them. */
  slot: number;
  photos: string[];
}

export function Face({ x, y, radius, slot, photos }: FaceProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${radius / 20})`}>
      <circle r="20" fill="#d5dde6" stroke="#fff" />
      <circle cy="-5" r="7" fill="#71849a" />
      <path d="M-13 15q13-20 26 0q-13 9-26 0" fill="#71849a" />
      {photos.length > 0 && (
        <image
          href={photos[slot % photos.length]}
          x="-20"
          y="-20"
          width="40"
          height="40"
          preserveAspectRatio="xMidYMid slice"
          style={{ clipPath: "circle(50%)" }}
        />
      )}
    </g>
  );
}
