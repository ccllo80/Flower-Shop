"use client";

import { useState } from "react";
import { UserRound } from "lucide-react";

export function DiscordAvatar({ src, alt, size }: { src: string | null; alt: string; size: number }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return <UserRound size={size} strokeWidth={1.3} aria-hidden="true" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      // The image can fail before React hydrates, so onError alone is not enough.
      ref={(image) => {
        if (image?.complete && image.naturalWidth === 0) setFailedSrc(src);
      }}
    />
  );
}
