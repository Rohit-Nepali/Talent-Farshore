import { Reveal } from "@/components/ui/Reveal";

export function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <Reveal as="details">
      <summary>{question}</summary>
      <p>{answer}</p>
    </Reveal>
  );
}
