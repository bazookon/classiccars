import { countVehicles } from "@/lib/vehicles";
import { getSettings } from "@/lib/settings";
import { voteCount } from "@/lib/votes";

export const metadata = { title: "Administración" };

export default function AdminHomePage() {
  const counts = countVehicles();
  const settings = getSettings();
  const votes = voteCount();
  return (
    <>
      <h1>Exhibición</h1>
      <section className="stat-row">
        <article className="stat">
          <b>{counts.total}</b>
          Autos
        </article>
        <article className="stat">
          <b>{counts.published}</b>
          Publicados
        </article>
        <article className="stat">
          <b>{votes}</b>
          Votos
        </article>
      </section>
      <section className="panel">
        <h2>{settings.eventTitle}</h2>
        <p>{settings.votingOpen ? "La votación está abierta." : "La votación está cerrada."}</p>
        <p>{settings.showResults ? "El público ve los resultados." : "Los resultados están ocultos."}</p>
        <div className="actions">
          <a className="button-link" href="/admin/template">
            Ver la plantilla
          </a>
          <a className="button-link" href="/admin/vehicles/new">
            Nuevo auto
          </a>
          <a className="button-link" href="/admin/voting">
            Controlar la votación
          </a>
        </div>
      </section>
    </>
  );
}
