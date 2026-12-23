import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

interface TrustItemProps { icon: string; title: string; text: string; delay: number }

export function TrustItem({ icon, title, text, delay }: TrustItemProps) {
  return (
    <Reveal delay={delay}>
      <Image src={`/assets/icons/trust/${icon}.svg`} alt="" width={30} height={30} />
      <p>
        <b>{title}</b>
        <span>{text}</span>
      </p>
    </Reveal>
  );
}
