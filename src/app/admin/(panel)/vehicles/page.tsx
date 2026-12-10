import Image from "next/image";
import { mediaUrl } from "@/lib/types";
import { listVehicles } from "@/lib/vehicles";
import { voteTotals } from "@/lib/votes";

export const metadata = { title: "Autos" };

export default function VehiclesPage() {
  const vehicles = listVehicles();
  const totals = voteTotals();
  return (
    <>
      <div className="sheet-toolbar">
        <h1>Autos</h1>
        <a className="button primary" href="/admin/vehicles/new">
          Nuevo auto
        </a>
      </div>
      {vehicles.length === 0 ? (
        <section className="empty-state">
          <h2>Todavía no hay autos.</h2>
          <p>Crea el primero o importa una planilla.</p>
        </section>
      ) : (
        <div className="table-wrap">
          <table className="list">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Auto</th>
                <th>País</th>
                <th>Orden</th>
                <th>Estado</th>
                <th>Votos</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle) => {
                const photo = mediaUrl(vehicle.photoPath);
                return (
                  <tr key={vehicle.id}>
                    <td>
                      {photo ? (
                        <Image className="thumb" src={photo} alt="" width={144} height={96} sizes="72px" />
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>
                      <a href={`/admin/vehicles/${vehicle.id}`}>
                        <strong>
                          {vehicle.brand} {vehicle.model}
                        </strong>
                        <div>
                          {vehicle.year}
                          {vehicle.owner ? ` · ${vehicle.owner}` : ""}
                        </div>
                      </a>
                    </td>
                    <td>{vehicle.countryCode}</td>
                    <td>{vehicle.sortOrder}</td>
                    <td>{vehicle.published ? "Publicado" : "Borrador"}</td>
                    <td>{totals[vehicle.id] ?? 0}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
