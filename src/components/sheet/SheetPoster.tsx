import { useId } from "react";
import { findBrand } from "@/lib/brands";
import { getCountry } from "@/lib/countries";
import type { SheetData } from "@/lib/types";
import { TechIcon, type IconName } from "./icons";
import { MapMark } from "./MapMark";
import styles from "./sheet.module.css";

const DEFAULT_NOTE = "Datos referenciales de fábrica; especificación exacta de la unidad por confirmar.";

const SPEC_ROWS: { icon: IconName; label: string; field: keyof SheetData }[] = [
  { icon: "origin", label: "Origen", field: "origin" },
  { icon: "factory", label: "Fabricante", field: "manufacturer" },
  { icon: "type", label: "Tipo", field: "vehicleType" },
  { icon: "body", label: "Carrocería", field: "bodyStyle" },
  { icon: "seats", label: "Plazas", field: "seats" },
  { icon: "drivetrain", label: "Configuración", field: "drivetrain" },
  { icon: "engine", label: "Motor", field: "engine" },
  { icon: "displacement", label: "Cilindrada", field: "displacement" },
  { icon: "power", label: "Potencia", field: "power" },
  { icon: "transmission", label: "Transmisión", field: "transmission" },
  { icon: "production", label: "Producción del modelo", field: "production" },
];

const PERFORMANCE_ROWS: { icon: IconName; label: string; field: keyof SheetData }[] = [
  { icon: "wheelbase", label: "Batalla", field: "wheelbase" },
  { icon: "height", label: "Altura", field: "height" },
  { icon: "weight", label: "Peso", field: "weight" },
  { icon: "speed", label: "Velocidad máxima", field: "topSpeed" },
];

function shown(value: string | number | null | undefined) {
  const text = String(value ?? "").trim();
  return text || "—";
}

function brandSize(text: string) {
  const length = text.length;
  if (length <= 5) return 58;
  if (length <= 8) return 50;
  if (length <= 11) return 42;
  if (length <= 14) return 34;
  return 28;
}

function modelSize(text: string) {
  const length = text.length;
  if (length <= 8) return 74;
  if (length <= 11) return 62;
  if (length <= 15) return 50;
  if (length <= 18) return 42;
  return 34;
}

function copySize(text: string, base: number, comfort: number, min: number) {
  const length = text.trim().length;
  if (length <= comfort) return base;
  return Math.max(min, Math.round((base * comfort) / length));
}

function Banner({ kind, children }: { kind: "overview" | "specs" | "performance" | "legacy"; children: string }) {
  const bannerClass = {
    overview: styles.overviewBanner,
    specs: styles.specsBanner,
    performance: styles.performanceBanner,
    legacy: styles.legacyBanner,
  }[kind];
  return (
    <div className={`${styles.banner} ${bannerClass}`}>
      <span>{children}</span>
      <i />
    </div>
  );
}

function Rows({ rows, data }: { rows: { icon: IconName; label: string; field: keyof SheetData }[]; data: SheetData }) {
  return (
    <div className={styles.rows}>
      {rows.map((row) => (
        <div className={styles.row} key={row.field}>
          <TechIcon name={row.icon} />
          <strong>{row.label}:</strong>
          <span>{shown(data[row.field] as string)}</span>
        </div>
      ))}
    </div>
  );
}

function Monogram({ text }: { text: string }) {
  const initials = text
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 3);
  return <div className={styles.monogram}>{initials || "?"}</div>;
}

function Laurels({ logoUrl, initials }: { logoUrl: string | null; initials: string }) {
  return (
    <div className={styles.laurels}>
      <svg viewBox="0 0 120 160" className={styles.laurelSvg} aria-hidden="true">
        <Leaves direction={-1} />
        <Leaves direction={1} />
      </svg>
      <div className={styles.laurelBadge}>{logoUrl ? <img src={logoUrl} alt="" /> : initials}</div>
    </div>
  );
}

function Leaves({ direction }: { direction: -1 | 1 }) {
  const leaves = Array.from({ length: 9 }, (_, index) => {
    const progress = index / 8;
    const y = 14 + progress * 132;
    const x = 60 + direction * (14 + Math.sin(progress * Math.PI) * 36);
    const rotation = direction * (-58 + progress * 78);
    return (
      <ellipse
        key={`${direction}-${index}`}
        cx={x}
        cy={y}
        rx="12"
        ry="4.4"
        fill="#c6a15a"
        transform={`rotate(${rotation} ${x} ${y})`}
      />
    );
  });
  const stem = direction < 0 ? "M58 10 C 38 46 34 96 54 150" : "M62 10 C 82 46 86 96 66 150";
  return (
    <g>
      <path d={stem} stroke="#b8923a" strokeWidth="1.6" fill="none" />
      {leaves}
    </g>
  );
}

export function SheetPoster({ data }: { data: SheetData }) {
  const country = getCountry(data.countryCode);
  const brand = data.brand.trim().toUpperCase() || "MARCA";
  const model = data.model.trim().toUpperCase() || "MODELO";
  const overview = data.overview.trim();
  const legacy = data.legacy.trim();
  const note = data.note.trim() || DEFAULT_NOTE;
  const logoUrl = findBrand(data.brand)?.logo ?? null;
  const sheet = { ...data, origin: data.origin.trim() || country?.name || "" };
  const flagClip = `wave-${useId().replace(/:/g, "")}`;

  return (
    <article className={styles.poster} lang="es">
      <div className={styles.texture} />
      <div className={styles.frame} />
      <div className={styles.frameInner} />
      <i className={`${styles.corner} ${styles.cornerTl}`} />
      <i className={`${styles.corner} ${styles.cornerTr}`} />
      <i className={`${styles.corner} ${styles.cornerBl}`} />
      <i className={`${styles.corner} ${styles.cornerBr}`} />

      <div className={styles.flagCorner}>
        <img src={`/flags/${data.countryCode.toLowerCase()}.svg`} alt="" />
      </div>
      <img className={styles.collectionLogo} src="/brand/historias.png" alt="Historias de Autos en autoCity" />
      <p className={styles.region}>{country?.region ?? ""}</p>
      <div className={styles.mapSlot}>
        <MapMark code={data.countryCode} />
      </div>
      <div className={styles.brandLockup}>
        {logoUrl ? <img src={logoUrl} alt="" /> : <Monogram text={brand} />}
      </div>

      <div className={styles.identity}>
        <p className={styles.brand} style={{ fontSize: brandSize(brand) }}>
          {brand}
        </p>
        <h1 className={styles.model} style={{ fontSize: modelSize(model) }}>
          {model}
        </h1>
        <div className={styles.yearRow}>
          <i />
          <strong>{data.year || "——"}</strong>
          <i />
        </div>
      </div>

      <div className={styles.photoSlot}>
        {data.photoUrl ? (
          <img src={data.photoUrl} alt={`${brand} ${model}`} />
        ) : (
          <div className={styles.photoEmpty}>
            <strong>Fotografía de la unidad</strong>
            <span>PNG con fondo transparente</span>
          </div>
        )}
      </div>

      <section className={styles.overview}>
        <Banner kind="overview">Presentación</Banner>
        <p style={{ fontSize: copySize(overview, 18.5, 540, 15) }}>{overview || "—"}</p>
      </section>

      <section className={styles.specs}>
        <Banner kind="specs">Ficha técnica</Banner>
        <Rows rows={SPEC_ROWS} data={sheet} />
        <p className={styles.note}>{note}</p>
      </section>

      <section className={styles.performance}>
        <Banner kind="performance">Dimensiones y prestaciones</Banner>
        <Rows rows={PERFORMANCE_ROWS} data={sheet} />
      </section>

      <section className={styles.legacy}>
        <Banner kind="legacy">Legado</Banner>
        <div className={styles.legacyBody}>
          <Laurels logoUrl={logoUrl} initials={brand.slice(0, 2)} />
          <p style={{ fontSize: copySize(legacy, 17.5, 340, 14.5) }}>{legacy || "—"}</p>
        </div>
      </section>

      <div className={styles.footerLines} />
      <img className={styles.footerLogo} src="/brand/classiccars.png" alt="ClassicCars.cl" />
      <div className={styles.flagWave}>
        <svg viewBox="0 0 340 180" aria-hidden="true">
          <defs>
            <clipPath id={flagClip} clipPathUnits="userSpaceOnUse">
              <path d="M6 62 C 62 34 108 92 168 58 C 228 24 278 62 334 36 L 328 118 C 274 148 224 102 164 136 C 104 170 58 122 8 146 Z" />
            </clipPath>
          </defs>
          <image
            href={`/flags/${data.countryCode.toLowerCase()}.svg`}
            x="0"
            y="6"
            width="340"
            height="170"
            clipPath={`url(#${flagClip})`}
            preserveAspectRatio="xMidYMid slice"
          />
        </svg>
      </div>
    </article>
  );
}
