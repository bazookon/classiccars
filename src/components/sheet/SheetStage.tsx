"use client";

import { useRef, useState } from "react";
import { domToPng } from "modern-screenshot";
import { vehicleSlug } from "@/lib/slug";
import type { SheetData } from "@/lib/types";
import { SheetPoster } from "./SheetPoster";

export function SheetStage({ data, download = false }: { data: SheetData; download?: boolean }) {
  const posterRef = useRef<HTMLDivElement>(null);

  return (
    <div className="sheet-stage">
      <div className="sheet-frame">
        <div className="sheet-canvas">
          <div ref={posterRef}>
            <SheetPoster data={data} />
          </div>
        </div>
      </div>
      {download && <DownloadButtons targetRef={posterRef} filename={`sheet-${vehicleSlug(data)}`} />}
    </div>
  );
}

function DownloadButtons({
  targetRef,
  filename,
}: {
  targetRef: React.RefObject<HTMLDivElement | null>;
  filename: string;
}) {
  const [busy, setBusy] = useState<2 | 4 | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function save(scale: 2 | 4) {
    const node = targetRef.current;
    if (!node || busy) return;
    setBusy(scale);
    setError(null);
    try {
      await document.fonts.ready;
      await Promise.all(
        [...node.querySelectorAll("img")].map((image) => (image.decode ? image.decode().catch(() => undefined) : undefined)),
      );
      const dataUrl = await domToPng(node, {
        scale,
        width: 1200,
        height: 1500,
        backgroundColor: "#f4e7cc",
      });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `${filename}${scale === 4 ? "-print" : ""}.png`;
      link.click();
    } catch {
      setError(
        scale === 4
          ? "No se pudo armar el PNG de impresión en este navegador. Prueba el de pantalla."
          : "No se pudo armar el PNG.",
      );
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="download-row">
      <button type="button" className="button primary" onClick={() => save(2)} disabled={busy !== null}>
        {busy === 2 ? "Generando…" : "Descargar PNG"}
      </button>
      <button type="button" className="button secondary" onClick={() => save(4)} disabled={busy !== null}>
        {busy === 4 ? "Generando…" : "PNG impresión 4800×6000"}
      </button>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}
