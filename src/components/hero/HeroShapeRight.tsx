import { HeroShape } from "./HeroShape";

/** Static source: public/assets/brand/hero-shape-right.svg */
export function HeroShapeRight() {
  return (
    <HeroShape side="right">
      <path d="M140 70h60l-80 140H65Z" fill="#8bdcd3" />
      <path d="M120 214h40v40h-40Z" fill="#92c841" />
    </HeroShape>
  );
}
