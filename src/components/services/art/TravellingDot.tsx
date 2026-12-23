export function TravellingDot({ path, begin }: { path: string; begin: number }) {
  return (
    <circle r="4" fill="#92c841">
      <animateMotion dur="1.5s" begin={`${begin}s`} repeatCount="indefinite" path={path} />
    </circle>
  );
}
