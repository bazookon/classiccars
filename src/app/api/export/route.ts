import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/auth";
import { listVehicles } from "@/lib/vehicles";

export const runtime = "nodejs";

export async function GET() {
  const jar = await cookies();
  if (!(await verifySessionToken(jar.get(ADMIN_COOKIE)?.value))) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const vehicles = listVehicles().map((vehicle) => ({
    brand: vehicle.brand,
    model: vehicle.model,
    year: vehicle.year,
    country: vehicle.countryCode,
    owner: vehicle.owner,
    unit: vehicle.unitLabel,
    published: vehicle.published,
    sort_order: vehicle.sortOrder,
    overview: vehicle.overview,
    legacy: vehicle.legacy,
    note: vehicle.note,
    origin: vehicle.origin,
    manufacturer: vehicle.manufacturer,
    type: vehicle.vehicleType,
    body: vehicle.bodyStyle,
    seats: vehicle.seats,
    drivetrain: vehicle.drivetrain,
    engine: vehicle.engine,
    displacement: vehicle.displacement,
    power: vehicle.power,
    transmission: vehicle.transmission,
    production: vehicle.production,
    wheelbase: vehicle.wheelbase,
    height: vehicle.height,
    weight: vehicle.weight,
    top_speed: vehicle.topSpeed,
    slug: vehicle.slug,
    photo_file: vehicle.photoPath,
    brand_logo_file: vehicle.brandLogoPath,
  }));
  return new NextResponse(JSON.stringify(vehicles, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": "attachment; filename=vehicles.json",
    },
  });
}
