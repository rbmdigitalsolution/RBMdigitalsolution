"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function LazyScreenshotImage({
  src,
  alt,
  sizes,
}: {
  src: string;
  alt: string;
  sizes: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const timeout = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(timeout);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative aspect-[2/1] bg-white">
      {visible ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading="lazy"
          fetchPriority="low"
          decoding="async"
          className="object-contain"
        />
      ) : (
        <div className="absolute inset-0 animate-pulse bg-surface-subtle" aria-hidden="true" />
      )}
      <noscript>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading="lazy"
          decoding="async"
          className="object-contain"
        />
      </noscript>
    </div>
  );
}
