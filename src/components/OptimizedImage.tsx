import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";

export interface OptimizedImageProps {
  src: string | StaticImageData;
  alt: string;
  width?: number;
  height?: number;
  /** Responsive sizes hint for raster images, e.g. "(max-width: 768px) 100vw, 50vw" */
  sizes?: string;
  /** Above-the-fold images only (hero / logo). Everything else lazy-loads. */
  priority?: boolean;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
  className?: string;
  style?: CSSProperties;
  "aria-hidden"?: boolean | "true" | "false";
}

/**
 * Drop-in replacement for raw <img>.
 *
 * - Raster images (png/jpg/webp/avif) go through next/image: automatic
 *   AVIF/WebP conversion, responsive srcset, quality 75, blur placeholder
 *   for static imports. This is the big win vs. shipping full-size PNGs.
 * - SVG / GIF are served as-is (Next cannot optimise them) but still get
 *   lazy loading + async decoding. Keep SVGs small — run
 *   scripts/optimize-media.mjs, which flags oversized SVGs that secretly
 *   contain embedded raster images.
 */
export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  loading,
  className,
  style,
  "aria-hidden": ariaHidden,
}: OptimizedImageProps) {
  const srcString = typeof src === "string" ? src : src.src;
  const isSvgOrGif = /\.(svg|gif)(\?.*)?$/i.test(srcString);

  if (isSvgOrGif) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={srcString}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : (loading ?? "lazy")}
        decoding="async"
        draggable={false}
        aria-hidden={ariaHidden === true || ariaHidden === "true" ? true : undefined}
        className={className}
        style={style}
      />
    );
  }

  const staticData = typeof src === "string" ? undefined : src;

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? staticData?.width ?? 800}
      height={height ?? staticData?.height ?? 600}
      sizes={sizes ?? "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 800px"}
      quality={75}
      priority={priority}
      loading={priority ? undefined : (loading ?? "lazy")}
      placeholder={staticData?.blurDataURL ? "blur" : "empty"}
      aria-hidden={ariaHidden === true || ariaHidden === "true" ? true : undefined}
      className={className}
      style={style}
    />
  );
}
