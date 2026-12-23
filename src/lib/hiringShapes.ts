/**
 * The outline that morphs between hiring steps: speech bubble, page, funnel,
 * video frame, circle. Each shape is resampled to the same number of points
 * so any two can be blended point by point.
 */
type Point = readonly [number, number];
const SAMPLES = 160;

const parse = (points: string): Point[] =>
  points.split(" ").map((pair) => {
    const [x, y] = pair.split(",").map(Number);
    return [x, y];
  });

const circle: Point[] = Array.from({ length: 61 }, (_, i) => {
  const angle = (i / 60) * 6.2832 - 1.5708;
  return [200 + 120 * Math.cos(angle), 150 + 120 * Math.sin(angle)];
});

function resample(points: Point[]): Point[] {
  const lengths = points
    .slice(1)
    .map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
  const total = lengths.reduce((a, b) => a + b);

  return Array.from({ length: SAMPLES }, (_, n) => {
    let left = (n / (SAMPLES - 1)) * total;
    let i = 0;
    while (i < lengths.length - 1 && left > lengths[i]) left -= lengths[i++];
    const t = Math.min(1, left / lengths[i]);
    const [a, b] = [points[i], points[i + 1]];
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  });
}

const SHAPES = [
  parse("60,70 280,70 280,130 340,95 340,205 280,170 280,230 60,230 60,70"),
  parse("100,30 250,30 300,80 300,270 100,270 100,30"),
  parse("60,40 340,40 230,160 230,265 170,240 170,160 60,40"),
  parse("20,110 130,110 130,70 270,70 270,110 380,110 380,200 270,200 270,230 130,230 130,200 20,200 20,110"),
  circle,
].map(resample);

/** Path for `step`, `blend` (0–1) of the way from the previous step's shape. */
export function hiringOutline(step: number, blend: number): string {
  const from = SHAPES[Math.max(0, step - 1)];
  const to = SHAPES[step];
  const mix = (a: number, b: number) => (a + (b - a) * blend).toFixed(1);
  return `M${to.map((p, i) => `${mix(from[i][0], p[0])} ${mix(from[i][1], p[1])}`).join("L")}`;
}
