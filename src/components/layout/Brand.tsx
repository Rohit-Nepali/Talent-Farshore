import Image from "next/image";
import Link from "next/link";

/** Both logos are stacked; header.css shows the white one until the header turns solid. */
export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Farshore Talent, home">
      <Image className="brand-light" src="/assets/logo-white.svg" alt="" width={182} height={44} loading="eager" />
      <Image className="brand-dark" src="/assets/logo.svg" alt="" width={182} height={44} loading="eager" />
    </Link>
  );
}
