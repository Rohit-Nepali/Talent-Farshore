import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LINKS } from "@/content/links";

export function RoleCard({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="role">
      <Image src={icon} alt="" width={30} height={30} />
      <span>{name}</span>
      <ButtonLink href={`${LINKS.openRoles}?role=${encodeURIComponent(name)}#apply`} label={`Apply now for ${name}`}>
        Apply now
      </ButtonLink>
    </div>
  );
}
