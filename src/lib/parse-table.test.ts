import { expect, test } from "bun:test";
import { parseCsv, rowToInput, rowsFromJson } from "./parse-table";
import { slugify, vehicleSlug } from "./slug";

test("slug keeps the brand, model and year", () => {
  expect(slugify("Ford Mustang 1966")).toBe("ford-mustang-1966");
  expect(vehicleSlug({ brand: "Mercedes-Benz", model: "300 SL", year: 1955, unitLabel: "A" })).toBe(
    "mercedes-benz-300-sl-1955-a",
  );
});

test("json accepts one object or a list and spanish aliases", () => {
  const rows = rowsFromJson(
    JSON.stringify({ marca: "Ford", modelo: "Mustang", anio: 1966, pais: "Estados Unidos" }),
  );
  const parsed = rowToInput(rows[0], { defaultPublished: true, sortOrder: 4 });
  if ("error" in parsed) throw new Error(parsed.error);
  expect(parsed.input.brand).toBe("Ford");
  expect(parsed.input.countryCode).toBe("US");
  expect(parsed.input.origin).toBe("Estados Unidos");
  expect(parsed.input.published).toBe(true);
  expect(parsed.input.sortOrder).toBe(4);
});

test("csv keeps quoted commas", () => {
  const rows = parseCsv('brand,model,year,country,engine\nFord,Mustang,1966,US,"V8, OHV"\n');
  const parsed = rowToInput(rows[0], { defaultPublished: false, sortOrder: 1 });
  if ("error" in parsed) throw new Error(parsed.error);
  expect(parsed.input.engine).toBe("V8, OHV");
  expect(parsed.input.published).toBe(false);
});

test("brand sets the country unless the row names another one", () => {
  const home = rowToInput({ brand: "chevy", model: "Bel Air", year: 1957 }, { defaultPublished: false, sortOrder: 1 });
  if ("error" in home) throw new Error(home.error);
  expect(home.input.brand).toBe("Chevrolet");
  expect(home.input.countryCode).toBe("US");

  const assembled = rowToInput(
    { brand: "Ford", model: "Mustang", year: 1966, country: "Mexico" },
    { defaultPublished: false, sortOrder: 1 },
  );
  if ("error" in assembled) throw new Error(assembled.error);
  expect(assembled.input.countryCode).toBe("MX");
  expect(assembled.input.origin).toBe("México");
});

test("catalog brands and Yugoslavia resolve", () => {
  const seat = rowToInput(
    { brand: "seat", model: "127", year: 1982, country: "ES" },
    { defaultPublished: false, sortOrder: 1 },
  );
  if ("error" in seat) throw new Error(seat.error);
  expect(seat.input.brand).toBe("SEAT");
  expect(seat.input.countryCode).toBe("ES");

  const zastava = rowToInput(
    { brand: "Zastava", model: "1100", year: 1981, country: "YU" },
    { defaultPublished: false, sortOrder: 2 },
  );
  if ("error" in zastava) throw new Error(zastava.error);
  expect(zastava.input.countryCode).toBe("YU");
  expect(zastava.input.origin).toBe("Yugoslavia");
});

test("a fractional year is rejected", () => {
  const parsed = rowToInput(
    { brand: "Ford", model: "Mustang Convertible", year: 1964.5 },
    { defaultPublished: false, sortOrder: 1 },
  );
  expect("error" in parsed).toBe(true);
});

test("unknown country is rejected", () => {
  const parsed = rowToInput({ brand: "Ford", model: "T", year: 1920, country: "Atlantis" }, { defaultPublished: false, sortOrder: 1 });
  expect("error" in parsed).toBe(true);
});
