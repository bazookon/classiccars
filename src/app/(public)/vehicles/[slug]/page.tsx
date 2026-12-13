import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VehicleArticle } from "@/components/site/VehicleArticle";
import { DirectionalTransition } from "@/components/site/DirectionalTransition";
import { TrackView } from "@/components/site/TrackView";
import { TransitionLink } from "@/components/site/TransitionLink";
import { EventCodeForm, VoteDock } from "@/components/site/VoteControls";
import { currentChoice, votingAccess } from "@/lib/access";
import { shareDescription, shareImagePath, shareTitle } from "@/lib/share";
import { getVehicleBySlug } from "@/lib/vehicles";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle || !vehicle.published) return { title: "Auto", robots: { index: false, follow: false } };
  const title = shareTitle(vehicle);
  const description = shareDescription(vehicle);
  const image = shareImagePath(vehicle.slug, vehicle.updatedAt);
  return {
    title,
    description,
    alternates: { canonical: `/vehicles/${vehicle.slug}` },
    openGraph: {
      title: `${title} · Historias de Autos`,
      description,
      url: `/vehicles/${vehicle.slug}`,
      siteName: "Historias de Autos",
      locale: "es_CL",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Historias de Autos`,
      description,
      images: [image],
    },
  };
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle || !vehicle.published) notFound();
  const access = await votingAccess();
  const choice = await currentChoice();

  return (
    <DirectionalTransition>
      <TrackView slug={vehicle.slug} />
      <main className="site-main vehicle-page">
        <TransitionLink className="back-link" href="/" types={["nav-back"]}>
          ← Exhibición
        </TransitionLink>
        {access.open && !access.unlocked && <EventCodeForm />}
        <VehicleArticle
          vehicle={vehicle}
          vote={
            <VoteDock
              vehicleId={vehicle.id}
              slug={vehicle.slug}
              brand={vehicle.brand}
              model={vehicle.model}
              year={vehicle.year}
              owner={vehicle.owner}
              open={access.open}
              unlocked={access.unlocked}
              selected={choice === vehicle.id}
              hasVote={choice !== null}
            />
          }
        />
      </main>
    </DirectionalTransition>
  );
}
