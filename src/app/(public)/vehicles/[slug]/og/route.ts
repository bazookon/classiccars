import { shareImage } from "@/lib/share";
import { getVehicleBySlug } from "@/lib/vehicles";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle || !vehicle.published) return new Response("Not found", { status: 404 });
  const png = await shareImage(vehicle);
  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
