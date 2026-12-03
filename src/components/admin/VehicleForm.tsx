"use client";

import { useActionState, useMemo, useState } from "react";
import { BRANDS, findBrand } from "@/lib/brands";
import { COUNTRIES, getCountry } from "@/lib/countries";
import type { SheetData, Vehicle } from "@/lib/types";
import { mediaUrl } from "@/lib/types";
import { removeVehicle, saveVehicle } from "@/server/actions";
import { SheetStage } from "@/components/sheet/SheetStage";

const empty: Vehicle = {
  id: "",
  slug: "",
  brand: "",
  model: "",
  year: new Date().getFullYear(),
  countryCode: "US",
  owner: "",
  unitLabel: "",
  published: false,
  sortOrder: 0,
  overview: "",
  legacy: "",
  note: "",
  origin: "",
  manufacturer: "",
  vehicleType: "",
  bodyStyle: "",
  seats: "",
  drivetrain: "",
  engine: "",
  displacement: "",
  power: "",
  transmission: "",
  production: "",
  wheelbase: "",
  height: "",
  weight: "",
  topSpeed: "",
  photoPath: null,
  brandLogoPath: null,
  createdAt: "",
  updatedAt: "",
};

export function VehicleForm({ vehicle }: { vehicle?: Vehicle }) {
  const initial = vehicle ?? empty;
  const [state, action, pending] = useActionState(saveVehicle, null);
  const [removeState, removeAction, removing] = useActionState(removeVehicle, null);
  const [draft, setDraft] = useState(initial);
  const [photoPreview, setPhotoPreview] = useState<string | null>(mediaUrl(initial.photoPath));

  function set<K extends keyof Vehicle>(key: K, value: Vehicle[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function onBrand(name: string) {
    const brand = findBrand(name);
    setDraft((current) => ({
      ...current,
      brand: brand?.name ?? name,
      countryCode: brand?.countryCode ?? current.countryCode,
    }));
  }

  const sheet: SheetData = useMemo(
    () => ({
      ...draft,
      year: Number(draft.year) || 0,
      photoUrl: photoPreview,
      brandLogoUrl: findBrand(draft.brand)?.logo ?? null,
    }),
    [draft, photoPreview],
  );

  const brandGroups = new Map<string, typeof BRANDS>();
  for (const brand of BRANDS) {
    const list = brandGroups.get(brand.countryCode) ?? [];
    list.push(brand);
    brandGroups.set(brand.countryCode, list);
  }

  return (
    <div className="editor">
      <form action={action} className="form-grid">
        {vehicle && <input type="hidden" name="id" value={vehicle.id} />}
        <section className="form-section">
          <h2>Identidad</h2>
          <div className="two">
            <label className="field">
              Marca
              <select name="brand" value={draft.brand} onChange={(event) => onBrand(event.target.value)} required>
                <option value="" disabled>
                  Elige una marca
                </option>
                {[...brandGroups.entries()].map(([code, brands]) => (
                  <optgroup key={code} label={getCountry(code)?.name ?? code}>
                    {brands.map((brand) => (
                      <option key={brand.name} value={brand.name}>
                        {brand.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <label className="field">
              Modelo
              <input name="model" value={draft.model} onChange={(event) => set("model", event.target.value)} required />
            </label>
          </div>
          <div className="two">
            <label className="field">
              Año
              <input name="year" type="number" min={1885} max={2035} value={draft.year} onChange={(event) => set("year", Number(event.target.value))} required />
            </label>
            <label className="field">
              País de origen
              <select name="country" value={draft.countryCode} onChange={(event) => set("countryCode", event.target.value)}>
                {COUNTRIES.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.name}
                  </option>
                ))}
              </select>
              <span className="hint">La marca propone el país. Cámbialo si la unidad se armó en otro, por ejemplo México.</span>
            </label>
          </div>
          <div className="two">
            <label className="field">
              Propietario
              <input name="owner" value={draft.owner} onChange={(event) => set("owner", event.target.value)} />
            </label>
            <label className="field">
              Unidad
              <input name="unit" value={draft.unitLabel} onChange={(event) => set("unitLabel", event.target.value)} />
            </label>
          </div>
          <div className="two">
            <label className="field">
              Orden en la exhibición
              <input name="sort_order" type="number" value={draft.sortOrder} onChange={(event) => set("sortOrder", Number(event.target.value))} />
            </label>
            <label className="check">
              <input name="published" type="checkbox" value="1" checked={draft.published} onChange={(event) => set("published", event.target.checked)} />
              Publicado en el sitio
            </label>
          </div>
        </section>

        <section className="form-section">
          <h2>Imágenes</h2>
          <label className="field">
            Foto del auto
            <input
              name="photo"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) setPhotoPreview(URL.createObjectURL(file));
              }}
            />
            <span className="hint">PNG recortado, sin fondo. El sitio no modifica la foto.</span>
          </label>
          {vehicle?.photoPath && (
            <label className="check">
              <input name="clearPhoto" type="checkbox" value="1" />
              Quitar la foto actual
            </label>
          )}
        </section>

        <section className="form-section">
          <h2>Textos</h2>
          <label className="field">
            Presentación
            <textarea name="overview" value={draft.overview} onChange={(event) => set("overview", event.target.value)} />
            <span className="hint">{wordCount(draft.overview)} palabras. En la ficha de referencia caben unas 65 a 85.</span>
          </label>
          <label className="field">
            Legado
            <textarea name="legacy" value={draft.legacy} onChange={(event) => set("legacy", event.target.value)} />
            <span className="hint">{wordCount(draft.legacy)} palabras. En la referencia caben unas 45 a 60.</span>
          </label>
          <label className="field">
            Nota al pie
            <input name="note" value={draft.note} onChange={(event) => set("note", event.target.value)} />
          </label>
        </section>

        <section className="form-section">
          <h2>Ficha técnica</h2>
          <Spec name="origin" label="Origen" value={draft.origin} onChange={(value) => set("origin", value)} />
          <Spec name="manufacturer" label="Fabricante" value={draft.manufacturer} onChange={(value) => set("manufacturer", value)} />
          <Spec name="type" label="Tipo" value={draft.vehicleType} onChange={(value) => set("vehicleType", value)} />
          <Spec name="body" label="Carrocería" value={draft.bodyStyle} onChange={(value) => set("bodyStyle", value)} />
          <div className="two">
            <Spec name="seats" label="Plazas" value={draft.seats} onChange={(value) => set("seats", value)} />
            <Spec name="drivetrain" label="Configuración" value={draft.drivetrain} onChange={(value) => set("drivetrain", value)} />
          </div>
          <Spec name="engine" label="Motor" value={draft.engine} onChange={(value) => set("engine", value)} />
          <div className="two">
            <Spec name="displacement" label="Cilindrada" value={draft.displacement} onChange={(value) => set("displacement", value)} />
            <Spec name="power" label="Potencia" value={draft.power} onChange={(value) => set("power", value)} />
          </div>
          <Spec name="transmission" label="Transmisión" value={draft.transmission} onChange={(value) => set("transmission", value)} />
          <Spec name="production" label="Producción del modelo" value={draft.production} onChange={(value) => set("production", value)} />
        </section>

        <section className="form-section">
          <h2>Dimensiones y prestaciones</h2>
          <div className="two">
            <Spec name="wheelbase" label="Batalla" value={draft.wheelbase} onChange={(value) => set("wheelbase", value)} />
            <Spec name="height" label="Altura" value={draft.height} onChange={(value) => set("height", value)} />
            <Spec name="weight" label="Peso" value={draft.weight} onChange={(value) => set("weight", value)} />
            <Spec name="top_speed" label="Velocidad máxima" value={draft.topSpeed} onChange={(value) => set("topSpeed", value)} />
          </div>
        </section>

        {state?.error && <p className="form-error">{state.error}</p>}
        <div className="actions">
          <button className="button primary" disabled={pending}>
            {pending ? "Guardando…" : "Guardar ficha"}
          </button>
        </div>
      </form>

      <aside className="editor-preview">
        <SheetStage data={sheet} download />
        {vehicle && (
          <form action={removeAction} className="form-section">
            <input type="hidden" name="id" value={vehicle.id} />
            <label className="check">
              <input type="checkbox" name="confirm" value="yes" />
              Eliminar este auto y sus votos
            </label>
            <button className="button secondary" disabled={removing}>
              Eliminar
            </button>
            {removeState?.error && <p className="form-error">{removeState.error}</p>}
          </form>
        )}
      </aside>
    </div>
  );
}

function Spec({
  name,
  label,
  value,
  onChange,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="field">
      {label}
      <input name={name} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function wordCount(text: string) {
  const words = text.trim().match(/\S+/g);
  return words?.length ?? 0;
}
