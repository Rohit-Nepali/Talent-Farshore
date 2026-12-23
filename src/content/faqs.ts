export const FAQS = [
  { id: "employment", question: "Who employs the specialist?", answer: "Farshore does. We employ your specialist in Nepal and look after their contract, payroll, leave and HR. You direct their daily work." },
  { id: "cost", question: "How much does it cost?", answer: "It depends on the role, experience and working hours. We quote a monthly rate before any search begins. The call is free." },
  { id: "hours", question: "Will they work Australian hours?", answer: "You choose: your full business day, an early Nepal start, or Nepal hours with some shared time." },
  { id: "choice", question: "Do we interview and choose the person?", answer: "Yes. Nobody is placed without your approval." },
  { id: "leaving", question: "What happens if someone leaves?", answer: "Farshore takes responsibility for finding a replacement and helping with the handover." },
  { id: "ownership", question: "Who owns the work they produce?", answer: "You do. Our agreements include confidentiality and assign the intellectual property to your business." },
  { id: "compliance", question: "Is hiring through Farshore legal and compliant?", answer: "Yes. Farshore is the employer in Nepal and follows local employment requirements. Your business contracts with Farshore for the service, so you don’t need to set up an entity overseas." },
  { id: "equipment", question: "What equipment and internet do specialists use?", answer: "We confirm each candidate has a suitable computer, reliable internet and backup power before they start. If your work needs specific hardware or security settings, we include that in the brief." },
  { id: "visit", question: "Can we meet the team in person?", answer: "Yes. We can help arrange a visit to our team in Kathmandu or a planning week with your specialist." },
];

type FaqId =
  | "employment" | "cost" | "hours" | "choice" | "leaving" | "ownership"
  | "compliance" | "equipment" | "visit";

/** Picks questions for a page, in the given order. */
export const pickFaqs = (...ids: FaqId[]) =>
  ids.flatMap((id) => FAQS.filter((faq) => faq.id === id));
