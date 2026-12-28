import type { ButtonHTMLAttributes } from "react";
import { SendIcon } from "@/components/icons/SendIcon";

interface SendButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  sending: boolean;
}

/** The button that sends a public form. */
export function SendButton({ label, sending, disabled, ...button }: SendButtonProps) {
  return (
    <button className="btn" disabled={sending || disabled} {...button}>
      {sending ? "Sending…" : <><SendIcon />{label}</>}
    </button>
  );
}
