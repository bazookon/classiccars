import { TemplatePreview } from "@/components/admin/TemplatePreview";

export const metadata = { title: "Plantilla" };

export default function TemplatePage() {
  return (
    <>
      <h1>Plantilla</h1>
      <p className="hint">
        Hay una sola maqueta. Cambian los datos, la foto, la bandera y el mapa. El logo sale de la marca.
      </p>
      <TemplatePreview />
    </>
  );
}
