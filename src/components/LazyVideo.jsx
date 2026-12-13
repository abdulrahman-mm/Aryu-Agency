/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";

/**
 * Performance-first video component that defers network loading until near
 * the viewport and pauses playback when scrolled out of view.
 */
function LazyVideo({
  src,
  className = "",
  eager = false,
  poster,
  ariaHidden = true,
  ...rest
}) {
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(eager);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (!prefersReducedMotion) {
            el.play?.().catch(() => {});
          }
        } else {
          el.pause?.();
        }
      },
      { rootMargin: "250px 0px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldLoad) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion && el.paused) {
      el.play?.().catch(() => {});
    }
  }, [shouldLoad]);

  const resolvedSrc = shouldLoad
    ? src.startsWith("/") || src.startsWith("http")
      ? src
      : `/${src.replace(/^\.\//, "")}`
    : undefined;

  return (
    <video
      ref={videoRef}
      src={resolvedSrc}
      poster={poster}
      preload={eager ? "metadata" : "none"}
      muted
      loop
      playsInline
      autoPlay={eager}
      aria-hidden={ariaHidden}
      className={className}
      {...rest}
    />
  );
}

export default LazyVideo;
