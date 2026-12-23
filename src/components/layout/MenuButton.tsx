import type { Ref } from "react";

interface MenuButtonProps { ref: Ref<HTMLButtonElement>; open: boolean; controls: string; onClick: () => void }

export function MenuButton({ ref, open, controls, onClick }: MenuButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      className="menu-button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls={controls}
      onClick={onClick}
    >
      <i />
      <i />
      <i />
    </button>
  );
}
