import { DirectionalTransition } from "@/components/site/DirectionalTransition";
import { TransitionLink } from "@/components/site/TransitionLink";
import { VehiclePhoto } from "@/components/site/VehiclePhoto";
import { EventCodeForm, VoteButton } from "@/components/site/VoteControls";
import { currentChoice, votingAccess } from "@/lib/access";
import { findBrand } from "@/lib/brands";
import { getCountry } from "@/lib/countries";
import { listVehicles } from "@/lib/vehicles";
import { voteTotals } from "@/lib/votes";

export default async function HomePage() {
  const access = await votingAccess();
  const choice = await currentChoice();
  const vehicles = listVehicles().filter((vehicle) => vehicle.published);
  const totals = access.settings.showResults ? voteTotals() : {};
  const { settings } = access;

  return (
    <DirectionalTransition>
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
            {vehicles.map((vehicle, index) => {
              const selected = choice === vehicle.id;
              const brand = findBrand(vehicle.brand);
              const country = getCountry(vehicle.countryCode) ?? getCountry(brand?.countryCode);
              const photo = (
                <VehiclePhoto
                  photoPath={vehicle.photoPath}
                  name={`car-${vehicle.id}`}
                  alt=""
                  sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 320px"
                  priority={index < 4}
                />
              );
              return (
                <article key={vehicle.id} className={selected ? "vehicle-card is-choice" : "vehicle-card"}>
                  <TransitionLink className="card-link" href={`/vehicles/${vehicle.slug}`} types={["nav-forward"]}>
                    <div className="card-photo">{photo ?? <span>{vehicle.brand.slice(0, 1)}</span>}</div>
                    <div className="card-head">
                      {brand && <img className="card-mark" src={brand.logo} alt="" />}
                      <div className="card-titles">
                        <p className="brand-label">{vehicle.brand}</p>
                        <h2>{vehicle.model}</h2>
                        <p className="card-year">{vehicle.year}</p>
                        {vehicle.owner && <p className="card-owner">{vehicle.owner}</p>}
                      </div>
                      {country && (
                        <img
                          className="card-flag"
                          src={`/flags/${country.code.toLowerCase()}.svg`}
                          alt={country.name}
                        />
                      )}
                    </div>
                    {settings.showResults && <p className="card-count">{totals[vehicle.id] ?? 0} votos</p>}
                  </TransitionLink>
                  {access.open && access.unlocked && <VoteButton vehicleId={vehicle.id} selected={selected} />}
                </article>
              );
            })}
          </section>
        )}
      </main>
    </DirectionalTransition>
  );
}
