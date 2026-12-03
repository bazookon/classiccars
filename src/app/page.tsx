import { PublicShell } from "@/components/site/PublicShell";
import { EventCodeForm, VoteButton } from "@/components/site/VoteControls";
import { currentChoice, votingAccess } from "@/lib/access";
import { mediaUrl } from "@/lib/types";
import { listVehicles } from "@/lib/vehicles";
import { voteTotals } from "@/lib/votes";

export default async function HomePage() {
  const access = await votingAccess();
  const choice = await currentChoice();
  const vehicles = listVehicles().filter((vehicle) => vehicle.published);
  const totals = access.settings.showResults ? voteTotals() : {};
  const { settings } = access;

  return (
    <PublicShell>
      <section className="hero-band">
        <div className="masthead">
          <p className="kicker">Exhibición</p>
          <h1>{settings.eventTitle}</h1>
          {settings.eventSubtitle && <p className="deck">{settings.eventSubtitle}</p>}
          <div className="meta-row">
            {settings.eventDate && <span className="pill gold">{settings.eventDate}</span>}
            {settings.eventPlace && <span className="pill gold">{settings.eventPlace}</span>}
            <span className={access.open ? "pill open" : "pill closed"}>
              {access.open ? "Votación abierta" : "Votación cerrada"}
            </span>
          </div>
        </div>
      </section>
      <main className="site-main">
        {access.open && !access.unlocked && <EventCodeForm />}

        {vehicles.length === 0 ? (
          <section className="empty-state">
            <h2>Los autos aparecen aquí cuando se publican.</h2>
            <p>La colección todavía no está visible. El día del evento vas a poder ver cada ficha y votar.</p>
          </section>
        ) : (
          <section className="vehicle-grid">
            {vehicles.map((vehicle) => {
              const photo = mediaUrl(vehicle.photoPath);
              const selected = choice === vehicle.id;
              return (
                <article key={vehicle.id} className={selected ? "vehicle-card is-choice" : "vehicle-card"}>
                  <a className="card-link" href={`/vehicles/${vehicle.slug}`}>
                    <div className="card-photo">
                      {photo ? <img src={photo} alt="" /> : <span>{vehicle.brand.slice(0, 1)}</span>}
                    </div>
                    <p className="brand-label">{vehicle.brand}</p>
                    <h2>{vehicle.model}</h2>
                    <p className="card-year">{vehicle.year}</p>
                    {vehicle.owner && <p className="card-owner">{vehicle.owner}</p>}
                    {settings.showResults && <p className="card-count">{totals[vehicle.id] ?? 0} votos</p>}
                  </a>
                  {access.open && access.unlocked && <VoteButton vehicleId={vehicle.id} selected={selected} />}
                </article>
              );
            })}
          </section>
        )}
      </main>
    </PublicShell>
  );
}
