import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VehicleArticle } from "@/components/site/VehicleArticle";
import { PublicShell } from "@/components/site/PublicShell";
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
    <PublicShell>
      <main className="site-main vehicle-page">
        <a className="back-link" href="/">
          ← Exhibición
        </a>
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
    </PublicShell>
  );
}
