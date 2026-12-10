import Image from "next/image";

const marks = {
  stories: { src: "/brand/historias.png", width: 1426, height: 620 },
  classic: { src: "/brand/classiccars.png", width: 1554, height: 529 },
} as const;

/** Raster mark through next/image so the browser gets a small WebP. */
export function BrandMark({
  name,
  className,
  alt,
  sizes,
  priority = false,
}: {
  name: keyof typeof marks;
  className?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  const mark = marks[name];
  return (
    <Image
      className={className}
      src={mark.src}
      alt={alt}
      width={mark.width}
      height={mark.height}
      sizes={sizes}
      priority={priority}
    />
  );
}
