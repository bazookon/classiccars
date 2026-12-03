import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SheetStage } from "@/components/sheet/SheetStage";
import { PublicShell } from "@/components/site/PublicShell";
import { VoteButton } from "@/components/site/VoteControls";
import { currentChoice, votingAccess } from "@/lib/access";
import { toSheetData } from "@/lib/types";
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
      <main className="site-main sheet-page">
        <div className="sheet-toolbar">
          <a className="back-link" href="/">
            ← Exhibición
          </a>
          <div>
            {vehicle.owner && <p className="card-owner">{vehicle.owner}</p>}
            {access.open && access.unlocked && <VoteButton vehicleId={vehicle.id} selected={choice === vehicle.id} />}
          </div>
        </div>
        <SheetStage data={toSheetData(vehicle)} download />
      </main>
    </PublicShell>
  );
}
