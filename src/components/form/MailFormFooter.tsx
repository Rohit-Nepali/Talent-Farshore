import { FormError } from "./FormError";
import { SendButton } from "./SendButton";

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
      <SendButton type="submit" label={button} sending={state === "sending"} disabled={state === "sent"} />
      {error && <FormError message={error} />}
      <p role="status">{state === "sent" && sentText}</p>
    </div>
  );
}
