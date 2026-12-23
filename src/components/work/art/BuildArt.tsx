import { easeOutCubic, range } from "@/lib/motion";
import { Box } from "./Box";
import { Draw } from "./Draw";
import { Move } from "./Move";

/** A wireframe becomes a built screen as the scan line crosses it. */
export function BuildArt({ progress: p }: { progress: number }) {
  const built = easeOutCubic(range(p, 0.2, 0.85));
  return (
    <>
      <Move progress={p} during={[0, 0.2]}>
        <path d="M40 20H400V150H40ZM40 36H400M100 36V150" className="guide" />
        <Box at={[258, 46, 60, 7]} tone="guide" />
        <Box at={[258, 68, 132, 52]} tone="guide" r={4} />
        <Box at={[258, 127, 110, 7]} tone="guide" />
      </Move>
      <clipPath id="build-clip">
        <rect x="38" y="16" width={212 * built} height="140" />
      </clipPath>
      <g clipPath="url(#build-clip)">
        <path d="M250 20H40V150H250Z" className="panel" />
        <path d="M40 36H250M100 36V150" className="outline" />
        <Box at={[50, 25, 80, 6]} tone="soft" />
        <Box at={[50, 48, 36, 5]} tone="dark" />
        <Box at={[50, 60, 30, 5]} tone="soft" />
        <Box at={[50, 72, 34, 5]} tone="soft" />
        <Box at={[112, 46, 72, 7]} tone="dark" />
        <Box at={[112, 57, 48, 4]} tone="soft" />
        <Box at={[112, 68, 128, 52]} tone="outline" r={4} />
        <Box at={[112, 128, 100, 5]} tone="soft" />
        <Box at={[112, 138, 80, 5]} tone="soft" />
      </g>
      <Draw progress={p} during={[0.45, 0.85]} d="M120 106 138 98 156 101 174 88 192 91 210 79 230 74" />
      <Move progress={p} during={[0.2, 0.85]} x={-210} fade={[1, 1]}>
        <path d="M250 16V154" className="key-line" />
        <Box at={[247, 11, 6, 6]} tone="key-fill" r={1} />
        <Box at={[247, 153, 6, 6]} tone="key-fill" r={1} />
      </Move>
      <path d="M44 166H396" className="guide" />
      <Draw progress={p} during={[0.2, 0.85]} d="M44 166H250" />
      <path d="M40 162l4 4-4 4-4-4ZM160 162l4 4-4 4-4-4Z" className="key-fill" />
      <path d="M280 162l4 4-4 4-4-4ZM400 162l4 4-4 4-4-4Z" className="key-line" />
    </>
  );
}
