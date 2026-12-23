import type { ReactNode } from "react";
import { HeroBlobs } from "@/components/hero/HeroBlobs";
import { HeroDots } from "@/components/hero/HeroDots";
import { HeroShapeLeft } from "@/components/hero/HeroShapeLeft";
import { HeroShapeRight } from "@/components/hero/HeroShapeRight";
import { cssVars } from "@/lib/cssVars";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  text: string;
  /** Underline colour: one logo colour per page. */
  accent: string;
  children?: ReactNode;
}

/** Opening section of every inner page; `children` are its buttons. */
export function PageHero({ eyebrow, title, text, accent, children }: PageHeroProps) {
  return (
    <div className="hero page-hero" style={cssVars({ "--accent": accent })}>
      <HeroBlobs />
      <HeroDots />
      <HeroShapeLeft />
      <HeroShapeRight />
      <div className="wrap">
        <p className="hero-eyebrow enter mt-4" style={cssVars({ "--delay": "0.1s" })}>{eyebrow}</p>
        <h1>
          <span>
            <b style={cssVars({ "--delay": "0.2s" })}>{title}</b>
          </span>
        </h1>
        <div className="hero-underline" />
        <p className="hero-lead enter" style={cssVars({ "--delay": "0.4s" })}>{text}</p>
        {children && (
          <p className="hero-actions enter" style={cssVars({ "--delay": "0.5s" })}>{children}</p>
        )}
      </div>
    </div>
  );
}
