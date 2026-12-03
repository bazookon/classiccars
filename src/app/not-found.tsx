import { PublicShell } from "@/components/site/PublicShell";

export default function NotFound() {
  return (
    <PublicShell>
      <main className="site-main">
        <section className="empty-state">
          <h2>Esa página no está.</h2>
          <p>
            <a href="/">Volver a la exhibición</a>
          </p>
        </section>
      </main>
    </PublicShell>
  );
}
