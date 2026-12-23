"use client";

import { useEffect, useState } from "react";

/** Object URLs for locally chosen images. Nothing is uploaded. */
export function useTeamPhotos() {
  const [photos, setPhotos] = useState<string[]>([]);
  useEffect(() => () => photos.forEach((url) => URL.revokeObjectURL(url)), [photos]);

  const choose = (files: FileList | null) => {
    if (files?.length) setPhotos([...files].map((file) => URL.createObjectURL(file)));
  };
  return { photos, choose };
}
