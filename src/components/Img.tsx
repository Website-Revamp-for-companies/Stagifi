import { getImageProps } from "next/image";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"img">, "src" | "srcSet" | "sizes"> & {
  src: string;
  /** How wide the image is displayed, as for next/image, e.g. "(max-width: 700px) 92vw, 33vw". */
  sizes: string;
  quality?: 75 | 85 | 90;
};

/**
 * Drop-in for a plain <img> whose box is already sized by CSS (width: 100% with object-fit or a
 * fixed aspect ratio). It keeps the element, classes and layout exactly as they were and only adds
 * a responsive `srcSet` served by the Next.js image optimizer, so phones download a file sized for
 * the phone instead of a 2,400 px original. Lazy-loaded and async-decoded by default; pass
 * `loading="eager"` and `fetchPriority="high"` for an above-the-fold image.
 *
 * Use next/image directly where the intrinsic dimensions are known; use this where they are not.
 */
/**
 * Very wide ListingIQ banners (about 2.5:1) are cropped with object-fit: cover into much narrower
 * boxes, so the visible width is far larger than the box and a box-based `sizes` would pick a file
 * that is too small and blurs the headline. They are already compact WebP files: serve the original.
 */
const SERVE_ORIGINAL = /\/listingiq-banners\/|\/listingiq-(hero|cta)-home\./;

export default function Img({ src, sizes, quality, alt = "", loading = "lazy", decoding = "async", ...rest }: Props) {
  if (SERVE_ORIGINAL.test(src)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...rest} alt={alt} src={src} loading={loading} decoding={decoding} />;
  }
  const { props } = getImageProps({ src, alt, fill: true, sizes, quality });
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...rest} alt={alt} src={props.src} srcSet={props.srcSet} sizes={props.sizes} loading={loading} decoding={decoding} />;
}
