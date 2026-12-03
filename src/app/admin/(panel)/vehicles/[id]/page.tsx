import { notFound } from "next/navigation";
import { VehicleForm } from "@/components/admin/VehicleForm";
import { getVehicle } from "@/lib/vehicles";

export const metadata = { title: "Editar auto" };

export default async function EditVehiclePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const vehicle = getVehicle(id);
  if (!vehicle) notFound();
  return (
    <>
      <h1>
        {vehicle.brand} {vehicle.model}
      </h1>
      {query.saved && <p className="form-ok">Ficha guardada.</p>}
      <VehicleForm vehicle={vehicle} />
    </>
  );
}
