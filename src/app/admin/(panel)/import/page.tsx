import { ImportForm } from "@/components/admin/ImportForm";

export const metadata = { title: "Importar" };

export default function ImportPage() {
  return (
    <>
      <h1>Importar</h1>
      <p>
        La planilla manda. Cada fila es un auto. Las columnas van en inglés: <code>brand</code>, <code>model</code>,{" "}
        <code>year</code>, <code>country</code>, <code>overview</code>, <code>legacy</code>, <code>engine</code> y el resto de la ficha.
        También se aceptan los nombres en español (<code>marca</code>, <code>modelo</code>, <code>anio</code>, <code>pais</code>).
      </p>
      <p className="actions">
        <a href="/examples/template.json">Plantilla JSON</a>
        <a href="/examples/template.csv">Plantilla CSV</a>
        <a href="/examples/ford-mustang-1966.json">Ejemplo Mustang</a>
        <a href="/api/export">Exportar autos</a>
      </p>
      <ImportForm />
    </>
  );
}
