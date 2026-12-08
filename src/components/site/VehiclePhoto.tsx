import Image from "next/image";
import { mediaUrl } from "@/lib/types";
import { ViewTransition } from "@/components/site/view-transition";

export function VehiclePhoto({
  photoPath,
  name,
  alt,
  sizes,
  priority = false,
}: {
  photoPath: string | null;
  name: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  const src = mediaUrl(photoPath);
  if (!src) return null;
  return (
    <ViewTransition name={name} share="morph" default="none">
      <Image
        className="car-photo"
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        style={{ objectFit: "contain", objectPosition: "center" }}
      />
    </ViewTransition>
  );
}
