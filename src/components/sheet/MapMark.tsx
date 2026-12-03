import { getCountry } from "@/lib/countries";
import { mapBoxes } from "./map-boxes";
import { mapRegions } from "./map-paths";

type Box = { x: number; y: number; x2: number; y2: number };

function placeLabel(frame: Box, country: Box, labelW: number, labelH: number) {
  const pad = 1.4;
  const gap = 3.6;
  const room = {
    top: country.y - frame.y,
    bottom: frame.y2 - country.y2,
    left: country.x - frame.x,
    right: frame.x2 - country.x2,
  };
  const side = (Object.entries(room) as [keyof typeof room, number][]).sort((a, b) => b[1] - a[1])[0][0];
  const midX = (country.x + country.x2) / 2 - labelW / 2;
  const midY = (country.y + country.y2) / 2 - labelH / 2;
  const raw =
    side === "top"
      ? { x: midX, y: country.y - gap - labelH }
      : side === "bottom"
        ? { x: midX, y: country.y2 + gap }
        : side === "left"
          ? { x: country.x - gap - labelW, y: midY }
          : { x: country.x2 + gap, y: midY };
  return {
    x: Math.min(Math.max(raw.x, frame.x + pad), frame.x2 - labelW - pad),
    y: Math.min(Math.max(raw.y, frame.y + pad), frame.y2 - labelH - pad),
  };
}

export function MapMark({ code }: { code: string }) {
  const country = getCountry(code);
  const region = country ? mapRegions[country.regionKey] : undefined;
  if (!country || !region) {
    return <p className="map-fallback">{code}</p>;
  }
  const [minX, minY, width, height] = region.viewBox.split(/[\s,]+/).map(Number);
  const frame = { x: minX, y: minY, x2: minX + width, y2: minY + height };
  const pin = region.pins[country.code];
  const land = mapBoxes[country.code];
  const label = country.name.toUpperCase();
  let fontSize = Math.min(width, height) * 0.055;
  let boxWidth = label.length * fontSize * 0.56 + fontSize * 1.25;
  const maxWidth = width * 0.7;
  if (boxWidth > maxWidth) {
    fontSize *= maxWidth / boxWidth;
    boxWidth = maxWidth;
  }
  const boxHeight = fontSize * 1.72;
  const labelPos = land
    ? placeLabel(frame, land, boxWidth, boxHeight)
    : { x: frame.x2 - boxWidth - 2, y: frame.y + 2 };
  const stroke = Math.max(0.4, width / 280);
  const base = region.shapes.filter((shape) => shape.code !== country.code);
  const highlight = region.shapes.filter((shape) => shape.code === country.code);
  const anchorX = Math.min(Math.max(pin?.x ?? labelPos.x, labelPos.x), labelPos.x + boxWidth);
  const anchorY = Math.min(Math.max(pin?.y ?? labelPos.y, labelPos.y), labelPos.y + boxHeight);

  return (
    <svg viewBox={region.viewBox} className="map-svg" role="img" aria-label={country.name}>
      {base.map((shape, index) => (
        <path key={`${shape.code}-${index}`} d={shape.d} fill="#8ea4b8" stroke="#f6edd9" strokeWidth={stroke} />
      ))}
      {highlight.map((shape, index) => (
        <path key={`hot-${index}`} d={shape.d} fill="#c3182e" stroke="#f4e7cc" strokeWidth={stroke * 1.15} />
      ))}
      {pin && (
        <line x1={pin.x} y1={pin.y} x2={anchorX} y2={anchorY} stroke="#122c4e" strokeWidth={stroke * 1.15} />
      )}
      <rect
        x={labelPos.x}
        y={labelPos.y}
        width={boxWidth}
        height={boxHeight}
        rx={stroke * 1.4}
        fill="#fff"
        stroke="#122c4e"
        strokeWidth={stroke}
      />
      <text
        x={labelPos.x + boxWidth / 2}
        y={labelPos.y + boxHeight * 0.72}
        textAnchor="middle"
        fill="#122c4e"
        fontFamily="Georgia, serif"
        fontSize={fontSize}
        fontWeight="700"
      >
        {label}
      </text>
      {pin && (
        <>
          <circle cx={pin.x} cy={pin.y} r={stroke * 3.6} fill="#fff" stroke="#122c4e" strokeWidth={stroke} />
          <circle cx={pin.x} cy={pin.y} r={stroke * 1.6} fill="#c3182e" />
        </>
      )}
    </svg>
  );
}
