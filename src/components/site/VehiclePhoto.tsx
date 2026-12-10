import Image from "next/image";
import { mediaUrl } from "@/lib/types";
import { ViewTransition } from "@/components/site/view-transition";

// The ficha column is the size that matters. The grid asks the server for
// that same file so opening a car does not fetch a larger image.
const photoSizes = "(max-width: 860px) 100vw, 780px";

export function VehiclePhoto({
  photoPath,
  name,
  alt,
  priority = false,
  objectPosition = "center",
}: {
  photoPath: string | null;
  name: string;
  alt: string;
  priority?: boolean;
  objectPosition?: string;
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
        sizes={photoSizes}
        priority={priority}
        style={{ objectFit: "contain", objectPosition }}
      />
    </ViewTransition>
  );
}
