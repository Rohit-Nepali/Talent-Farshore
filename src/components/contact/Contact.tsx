import { ContactForm } from "./ContactForm";
import { ContactSide } from "./ContactSide";

export function Contact() {
  return (
    <section aria-label="Send us a message">
      <div className="wrap form-layout contact-layout">
        <ContactForm />
        <ContactSide />
      </div>
    </section>
  );
}
