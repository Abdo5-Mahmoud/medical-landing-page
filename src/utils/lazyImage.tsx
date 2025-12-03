import React, { useEffect, useRef, useState } from "react";

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
}

/**
 * LazyImage Component
 * - Supports browser-native lazy loading
 * - Uses IntersectionObserver as fallback
 * - Optimized for performance (decoding async + no-blocking)
 */
export default function LazyImage({ src, alt = "", ...rest }: LazyImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  useEffect(() => {
    // If native lazy-loading is supported → use it
    if ("loading" in HTMLImageElement.prototype) {
      setLoadedSrc(src);
      return;
    }

    // Fallback → IntersectionObserver
    let observer: IntersectionObserver | null = null;

    if (imgRef.current) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setLoadedSrc(src);
            if (observer) observer.disconnect();
          }
        });
      });
      observer.observe(imgRef.current);
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={loadedSrc ?? ""}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={{ opacity: loadedSrc ? 1 : 0, transition: "opacity 0.3s ease" }}
      {...rest}
    />
  );
}
