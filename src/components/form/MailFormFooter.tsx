import { CONTACT_EMAIL } from "@/content/links";

/** Submit button, plus what to do next once the email app has been opened. */
export function MailFormFooter({ button, opened }: { button: string; opened: boolean }) {
  return (
    <div className="form-footer">
      <button type="submit" className="btn">{button}</button>
      <p role="status">
        {opened ? (
          <>
            Your email app should now be open with your details filled in. Press send to finish.
            Nothing opened? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </>
        ) : (
          "This opens an email to us with your details filled in."
        )}
      </p>
    </div>
  );
}
