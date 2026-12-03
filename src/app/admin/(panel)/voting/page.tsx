import { ResetVotesForm } from "@/components/admin/ResetVotesForm";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { getSettings } from "@/lib/settings";
import { listVehicles } from "@/lib/vehicles";
import { voteTotals } from "@/lib/votes";

export const metadata = { title: "Votación" };

export default function VotingPage() {
  const settings = getSettings();
  const totals = voteTotals();
  const vehicles = [...listVehicles()].sort((left, right) => (totals[right.id] ?? 0) - (totals[left.id] ?? 0));
  return (
    <>
      <h1>Votación</h1>
      <SettingsForm settings={settings} />
      <h2 className="section-title" style={{ marginTop: 28 }}>
        Conteo
      </h2>
      <div className="table-wrap">
        <table className="list">
          <thead>
            <tr>
              <th>Auto</th>
              <th>Votos</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((vehicle) => (
              <tr key={vehicle.id}>
                <td>
                  {vehicle.brand} {vehicle.model} {vehicle.year}
                  {vehicle.published ? "" : " · borrador"}
                </td>
                <td>{totals[vehicle.id] ?? 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 24 }}>
        <ResetVotesForm />
      </div>
    </>
  );
}
