import Image from "next/image";
import { CLIENTS } from "@/content/clients";

export function ClientLogos({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul aria-hidden={duplicate || undefined}>
      {CLIENTS.map(({ name, src }) => (
        <li key={name}>
          <Image src={src} alt={duplicate ? "" : name} width={180} height={40} loading="eager" />
        </li>
      ))}
    </ul>
  );
}
