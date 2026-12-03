import { VehicleForm } from "@/components/admin/VehicleForm";

export const metadata = { title: "Nuevo auto" };

export default function NewVehiclePage() {
  return (
    <>
      <h1>Nuevo auto</h1>
      <VehicleForm />
    </>
  );
}
