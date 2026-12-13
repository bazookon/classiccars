import { DirectionalTransition } from "@/components/site/DirectionalTransition";
import { TransitionLink } from "@/components/site/TransitionLink";
import { VehiclePhoto } from "@/components/site/VehiclePhoto";
import { getCountry } from "@/lib/countries";
import { getSettings } from "@/lib/settings";
import { listVehicles } from "@/lib/vehicles";
import { fichaHref } from "@/lib/utm";
import { voteTotals } from "@/lib/votes";

export const metadata = { title: "Resultados" };

export default function ResultsPage() {
  const settings = getSettings();
  const vehicles = listVehicles().filter((vehicle) => vehicle.published);
  const totals = voteTotals();
  const ranked = [...vehicles].sort((left, right) => (totals[right.id] ?? 0) - (totals[left.id] ?? 0) || left.sortOrder - right.sortOrder);
  const max = Math.max(1, ...ranked.map((vehicle) => totals[vehicle.id] ?? 0));
  const leader = ranked[0] && (totals[ranked[0].id] ?? 0) > 0 ? ranked[0].id : null;

  return (
    <DirectionalTransition>
      <section className="hero-band">
        <div className="masthead">
          <p className="kicker">Votación</p>
          <h1>Resultados</h1>
        </div>
      </section>
      <main className="site-main">
        {!settings.showResults ? (
          <section className="empty-state">
            <h2>Los resultados todavía no se publican.</h2>
            <p>Cuando cierre la votación, el conteo aparece en esta página.</p>
          </section>
        ) : ranked.length === 0 ? (
          <section className="empty-state">
            <h2>No hay autos publicados.</h2>
          </section>
        ) : (
          <section className="ranking">
            {ranked.map((vehicle, index) => {
              const votes = totals[vehicle.id] ?? 0;
              return (
                <TransitionLink
                  key={vehicle.id}
                  className={vehicle.id === leader ? "rank-row leader" : "rank-row"}
                  href={fichaHref(vehicle.slug, "resultados", "ranking")}
                  types={["nav-forward"]}
                >
                  <b>{index + 1}</b>
                  <span className="rank-photo">
                    <VehiclePhoto
                      photoPath={vehicle.photoPath}
                      name={`car-${vehicle.id}`}
                      alt=""
                      priority={index < 2}
                    />
                    {!vehicle.photoPath && <span>{vehicle.brand.slice(0, 1)}</span>}
                  </span>
                  <span>
                    <strong>
                      {vehicle.brand} {vehicle.model}
                    </strong>
                    <small>
                      {" "}
                      {vehicle.year} · {getCountry(vehicle.countryCode)?.name}
                    </small>
                    <div className="bar">
                      <span style={{ width: `${(votes / max) * 100}%` }} />
                    </div>
                  </span>
                  <em>{votes}</em>
                </TransitionLink>
              );
            })}
          </section>
        )}
      </main>
    </DirectionalTransition>
  );
}
