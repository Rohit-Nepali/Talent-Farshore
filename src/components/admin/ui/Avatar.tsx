"use client";

import Image from "next/image";
import { useState } from "react";
import { AdminIcon } from "@/components/icons/AdminIcon";

interface AvatarProps {
  /** The name or email whose first letter stands in for a missing picture. Null when there is no account to name. */
  name: string | null;
  src?: string | null;
  large?: boolean;
}

/** The admin's picture, else their first letter, else a grey figure. */
export function Avatar({ name, src, large }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const size = large ? 128 : 32;
  return (
    <span className={`admin-avatar ${name ? "" : "is-unknown"} ${large ? "is-large" : ""}`} aria-hidden="true">
      {src && src !== failedSrc ? (
        // Unoptimized: it is already small, and the optimizer has no session to fetch it with.
        <Image src={src} alt="" width={size} height={size} unoptimized onError={() => setFailedSrc(src)} />
      ) : name ? [...name][0].toUpperCase() : <AdminIcon name="user" />}
    </span>
  );
}
