import { CodeIcon } from "@/components/icons/CodeIcon";
import { SearchIcon } from "@/components/icons/SearchIcon";
import { TeamAddIcon } from "@/components/icons/TeamAddIcon";
import type { WAYS } from "@/content/services";
import { cssVars } from "@/lib/cssVars";

const ICONS = {
  recruitment: SearchIcon,
  augmentation: TeamAddIcon,
  development: CodeIcon,
};

export function WayCard({ way, index }: { way: (typeof WAYS)[number]; index: number }) {
  const Icon = ICONS[way.id];
  return (
    <a
      href="#services"
      className={`way way-${way.id}`}
      style={cssVars({ "--delay": `${1.9 + index * 0.15}s`, "--wake-delay": `${index * 2}s` })}
    >
      <i className="way-icon" style={{ background: way.color }}>
        <Icon />
      </i>
      <b>{way.title}</b>
      <br />
      {way.text}
    </a>
  );
}
