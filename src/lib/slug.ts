export function slugify(value: string) {
  const slug = value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "vehicle";
}

export function vehicleSlug(input: { brand: string; model: string; year: number; unitLabel: string }) {
  const unit = input.unitLabel.trim();
  return slugify(`${input.brand}-${input.model}-${input.year}${unit ? `-${unit}` : ""}`);
}
