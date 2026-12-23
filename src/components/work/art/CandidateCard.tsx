import { Box } from "./Box";

export function CandidateCard({ x, y }: { x: number; y: number }) {
  return (
    <>
      <Box at={[x, y, 58, 104]} tone="panel" r={6} />
      <Box at={[x + 10, y + 12, 18, 18]} tone="soft" r={4} />
      <Box at={[x + 10, y + 40, 38, 4]} tone="soft" />
      <Box at={[x + 10, y + 50, 26, 4]} tone="soft" />
      <Box at={[x + 10, y + 80, 16, 10]} tone="outline" r={5} />
      <Box at={[x + 30, y + 80, 16, 10]} tone="outline" r={5} />
    </>
  );
}
