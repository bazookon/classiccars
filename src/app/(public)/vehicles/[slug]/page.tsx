import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VehicleArticle } from "@/components/site/VehicleArticle";
import { DirectionalTransition } from "@/components/site/DirectionalTransition";
import { TransitionLink } from "@/components/site/TransitionLink";
import { EventCodeForm, VoteDock } from "@/components/site/VoteControls";
import { currentChoice, votingAccess } from "@/lib/access";
import { getVehicleBySlug } from "@/lib/vehicles";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) return { title: "Auto" };
  return { title: `${vehicle.brand} ${vehicle.model} ${vehicle.year}` };
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle || !vehicle.published) notFound();
  const access = await votingAccess();
  const choice = await currentChoice();

  return (
    <DirectionalTransition>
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
