import { FormError } from "./FormError";

interface MailFormFooterProps {
  button: string;
  state: "idle" | "sending" | "sent";
  error: string | null;
  sentText: string;
}

/** Submit button, plus how sending went. */
export function MailFormFooter({ button, state, error, sentText }: MailFormFooterProps) {
  return (
    <div className="form-footer">
      <button type="submit" className="btn" disabled={state !== "idle"}>{state === "sending" ? "Sending…" : button}</button>
      {error && <FormError message={error} />}
      <p role="status">{state === "sent" && sentText}</p>
    </div>
  );
}
