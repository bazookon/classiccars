import { SettingsForm } from "@/components/admin/SettingsForm";
import { getSettings } from "@/lib/settings";

export const metadata = { title: "Ajustes" };

export default function SettingsPage() {
  return (
    <>
      <h1>Ajustes</h1>
      <SettingsForm settings={getSettings()} />
    </>
  );
}
