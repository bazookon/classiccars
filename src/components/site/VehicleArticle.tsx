import type { ReactNode } from "react";
import { findBrand } from "@/lib/brands";
import { getCountry } from "@/lib/countries";
import { VehiclePhoto } from "@/components/site/VehiclePhoto";
import type { Vehicle } from "@/lib/types";

type TextField = {
  [Key in keyof Vehicle]: Vehicle[Key] extends string ? Key : never;
}[keyof Vehicle];

const SPECS: { label: string; field: TextField }[] = [
  { label: "Origen", field: "origin" },
  { label: "Fabricante", field: "manufacturer" },
  { label: "Tipo", field: "vehicleType" },
  { label: "Carrocería", field: "bodyStyle" },
  { label: "Plazas", field: "seats" },
  { label: "Configuración", field: "drivetrain" },
  { label: "Motor", field: "engine" },
  { label: "Cilindrada", field: "displacement" },
  { label: "Potencia", field: "power" },
  { label: "Transmisión", field: "transmission" },
  { label: "Producción del modelo", field: "production" },
];

const PERFORMANCE: { label: string; field: TextField }[] = [
  { label: "Batalla", field: "wheelbase" },
  { label: "Altura", field: "height" },
  { label: "Peso", field: "weight" },
  { label: "Velocidad máxima", field: "topSpeed" },
];

function text(value: string | number | null | undefined) {
  return String(value ?? "").trim();
}

export function VehicleArticle({ vehicle, vote }: { vehicle: Vehicle; vote: ReactNode }) {
  const brand = findBrand(vehicle.brand);
  const country = getCountry(vehicle.countryCode);
  const title = `${vehicle.brand} ${vehicle.model}`;
  const photo = (
    <VehiclePhoto
      photoPath={vehicle.photoPath}
      name={`car-${vehicle.id}`}
      alt={title}
      sizes="(max-width: 860px) 100vw, 720px"
      priority
    />
  );
  const specs = SPECS.filter((row) => text(vehicle[row.field]));
  const performance = PERFORMANCE.filter((row) => text(vehicle[row.field]));

  return (
    <div className="vehicle-layout">
      <header className="vehicle-hero">
        {brand && <img className="vehicle-mark" src={brand.logo} alt="" />}
        <div>
          <p className="vehicle-kicker">{vehicle.brand}</p>
          <h1>{vehicle.model}</h1>
          <p className="vehicle-facts">
            <span className="year">{vehicle.year}</span>
            {country && (
              <span className="vehicle-origin">
                <img src={`/flags/${country.code.toLowerCase()}.svg`} alt="" />
                {country.name}
              </span>
            )}
            {text(vehicle.owner) && <span>{vehicle.owner}</span>}
            {text(vehicle.unitLabel) && <span>{vehicle.unitLabel}</span>}
          </p>
        </div>
      </header>

      {vote}

      <div className="vehicle-body">
        <figure className="vehicle-photo">
          {photo ?? <figcaption>Fotografía de la unidad</figcaption>}
        </figure>

        {text(vehicle.overview) && (
          <section className="vehicle-section">
            <h2>Presentación</h2>
            <p className="vehicle-copy">{vehicle.overview}</p>
          </section>
        )}

        {specs.length > 0 && (
          <section className="vehicle-section">
            <h2>Ficha técnica</h2>
            <dl className="spec-table">
              {specs.map((row) => (
                <div className="spec-row" key={row.field}>
                  <dt>{row.label}</dt>
                  <dd>{text(vehicle[row.field])}</dd>
                </div>
              ))}
            </dl>
            {text(vehicle.note) && <p className="vehicle-note">{vehicle.note}</p>}
          </section>
        )}

        {performance.length > 0 && (
          <section className="vehicle-section">
            <h2>Dimensiones y prestaciones</h2>
            <dl className="perf-grid">
              {performance.map((row) => (
                <div key={row.field}>
                  <dt>{row.label}</dt>
                  <dd>{text(vehicle[row.field])}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {text(vehicle.legacy) && (
          <section className="vehicle-section">
            <h2>Legado</h2>
            <p className="vehicle-copy">{vehicle.legacy}</p>
          </section>
        )}
      </div>
    </div>
  );
}
