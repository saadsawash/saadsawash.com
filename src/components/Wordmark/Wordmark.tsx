import Image from "next/image";

export type WordmarkProps = {
  /** `light` (cream) for dark backgrounds, `dark` (charcoal) for light backgrounds. */
  tone?: "light" | "dark";
  /** Rendered height in pixels; width follows the logo's aspect ratio. */
  height?: number;
};

// Intrinsic size of the exported SVG (see "03 Brand Assets/Logos" in the brand folder).
const RATIO = 515 / 112;

/** The "Saad Sawash" wordmark with its gold underline. Vector outlines, so it never depends on fonts. */
export function Wordmark({ tone = "light", height = 34 }: WordmarkProps) {
  return (
    <Image
      src={`/brand/saad-sawash-wordmark-${tone}.svg`}
      alt="Saad Sawash"
      width={Math.round(height * RATIO)}
      height={height}
      unoptimized
      preload
    />
  );
}
