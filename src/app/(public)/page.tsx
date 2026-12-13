import { DirectionalTransition } from "@/components/site/DirectionalTransition";
import { RestoreHomeScroll, TransitionLink } from "@/components/site/TransitionLink";
import { VehiclePhoto } from "@/components/site/VehiclePhoto";
import { EventCodeForm, VoteButton } from "@/components/site/VoteControls";
import { currentChoice, votingAccess } from "@/lib/access";
import { findBrand } from "@/lib/brands";
import { getCountry } from "@/lib/countries";
import { listVehicles } from "@/lib/vehicles";
import { fichaHref } from "@/lib/utm";
import { voteTotals } from "@/lib/votes";

export default async function HomePage() {
  const access = await votingAccess();
  const choice = await currentChoice();
  const vehicles = listVehicles().filter((vehicle) => vehicle.published);
  const totals = access.settings.showResults ? voteTotals() : {};
  const { settings } = access;

  return (
    <DirectionalTransition>
      <RestoreHomeScroll />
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
      {access.open && !access.unlocked && (
        <div className="site-main">
          <EventCodeForm />
        </div>
      )}
      {vehicles.length === 0 ? (
        <main className="site-main">
          <section className="empty-state">
            <h2>Los autos aparecen aquí cuando se publican.</h2>
            <p>La colección todavía no está visible. El día del evento vas a poder ver cada ficha y votar.</p>
          </section>
        </main>
      ) : (
        <main className="brochure">
          {vehicles.map((vehicle, index) => {
            const selected = choice === vehicle.id;
            const brand = findBrand(vehicle.brand);
            const country = getCountry(vehicle.countryCode) ?? getCountry(brand?.countryCode);
            const photoHref = fichaHref(vehicle.slug, "inicio", "foto");
            const moreHref = fichaHref(vehicle.slug, "inicio", "ver-mas");
            const overview = vehicle.overview.trim();
            const flip = index % 2 === 1;
            const photo = (
              <VehiclePhoto
                photoPath={vehicle.photoPath}
                name={`car-${vehicle.id}`}
                alt=""
                priority={index < 2}
              />
            );
            return (
              <article
                key={vehicle.id}
                className={["brochure-band", flip && "is-flip", selected && "is-choice"].filter(Boolean).join(" ")}
                style={{ zIndex: vehicles.length - index }}
              >
                <div className="brochure-sheet">
                  <div className="sheet-photo">
                    <TransitionLink className="sheet-photo-link" href={photoHref} types={["nav-forward"]}>
                      <div className="brochure-frame">{photo ?? <span>{vehicle.brand.slice(0, 1)}</span>}</div>
                    </TransitionLink>
                  </div>
                  <div className="sheet-copy">
                    <div className="sheet-sticky">
                      <div className="sheet-head">
                        {brand && <img className="card-mark" src={brand.logo} alt="" />}
                        <div className="sheet-titles">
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
                      <div className="sheet-actions">
                        <TransitionLink className="sheet-more" href={moreHref} types={["nav-forward"]}>
                          Ver más
                        </TransitionLink>
                        {settings.showResults && <p className="card-count">{totals[vehicle.id] ?? 0} votos</p>}
                        {access.open && access.unlocked && (
                          <VoteButton vehicleId={vehicle.id} slug={vehicle.slug} source="inicio" selected={selected} />
                        )}
                      </div>
                    </div>
                    <p className={overview ? "sheet-overview" : "sheet-overview is-empty"}>
                      {overview || "Este auto todavía no tiene presentación."}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </main>
      )}
    </DirectionalTransition>
  );
}
