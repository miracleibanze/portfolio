"use client";

import Image from "next/image";
import { useState } from "react";

type ProjectImageProps = {
  src?: string;
  alt: string;
  sizes: string;
};

export function ProjectImage({ src, alt, sizes }: ProjectImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={`${alt} placeholder`}
        className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-secondary/10 via-white/50 to-primary/10 text-darkPrimary/40"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 96 72"
          className="h-16 w-20"
          fill="none"
        >
          <rect
            x="8"
            y="8"
            width="80"
            height="56"
            rx="8"
            stroke="currentColor"
            strokeWidth="3"
          />
          <circle cx="32" cy="27" r="6" fill="currentColor" />
          <path
            d="m16 54 20-18 12 11 10-9 22 16"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
          />
        </svg>
        <span className="text-xs font-medium">Project image</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized
      onError={() => setFailedSrc(src)}
      className="object-cover object-top"
    />
  );
}
