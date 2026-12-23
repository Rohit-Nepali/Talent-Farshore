import { HeroShape } from "./HeroShape";

/** Static source: public/assets/brand/hero-shape-left.svg */
export function HeroShapeLeft() {
  return (
    <HeroShape side="left">
      <path d="M20 20h60l60 190H95Z" fill="#00bfe3" />
      <path d="M0 140h70l80 70H95Z" fill="#0079c0" />
      <path d="M95 210h55l-80 45H20Z" fill="#4736a3" />
    </HeroShape>
  );
}
