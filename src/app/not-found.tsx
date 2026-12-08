import { PublicShell } from "@/components/site/PublicShell";
import { TransitionLink } from "@/components/site/TransitionLink";

export default function NotFound() {
  return (
    <PublicShell>
      <main className="site-main">
        <section className="empty-state">
          <h2>Esa página no está.</h2>
          <p>
            <TransitionLink href="/" types={["nav-fade"]}>
              Volver a la exhibición
            </TransitionLink>
          </p>
        </section>
      </main>
    </PublicShell>
  );
}
