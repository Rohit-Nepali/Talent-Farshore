import { CONTACT_EMAIL } from "@/content/links";

export function FormError({ message }: { message: string }) {
  return (
    <p className="form-error" role="alert">
      {message} You can also write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
    </p>
  );
}
