import type { SheetData, VehicleInput } from "./types";

const blankNote = "Datos referenciales de fábrica; especificación exacta de la unidad por confirmar.";

export const mustangInput: VehicleInput = {
  brand: "Ford",
  model: "Mustang",
  year: 1966,
  countryCode: "US",
  owner: "",
  unitLabel: "",
  published: false,
  sortOrder: 1,
  overview:
    "El Ford Mustang de 1966 consolidó el fenómeno del pony car iniciado por la marca en 1964. Con su diseño deportivo, dimensiones compactas y amplia variedad de motorizaciones, se transformó rápidamente en un ícono de la industria norteamericana. Esta unidad, equipada con motor V8 289 y transmisión automática, representa una de las configuraciones más apreciadas del modelo. Su presencia en Chile y su enorme popularidad lo convirtieron en un clásico altamente valorado por coleccionistas y aficionados.",
  legacy:
    "El Mustang definió una nueva categoría de automóviles deportivos accesibles y se convirtió en uno de los mayores íconos de Ford. Su combinación de estilo, rendimiento y versatilidad marcó a toda una generación. Hoy sigue siendo una referencia cultural y un clásico de alto valor histórico y coleccionable.",
  note: blankNote,
  origin: "Estados Unidos",
  manufacturer: "Ford Motor Company",
  vehicleType: "Coupé deportivo (Pony Car)",
  bodyStyle: "Hardtop 2 puertas",
  seats: "4",
  drivetrain: "Motor delantero, tracción trasera",
  engine: "V8 289 cu in (Windsor), OHV",
  displacement: "4.736 cm³",
  power: "200 HP a 4.400 rpm",
  transmission: "Automática de 3 velocidades",
  production: "1964 – 1973",
  wheelbase: "2.743 mm",
  height: "aprox. 1.295 mm",
  weight: "aprox. 1.300 kg",
  topSpeed: "aprox. 180 km/h",
};

export const blazerInput: VehicleInput = {
  brand: "Chevrolet",
  model: "Blazer K5",
  year: 1991,
  countryCode: "US",
  owner: "",
  unitLabel: "",
  published: false,
  sortOrder: 2,
  overview:
    "La Chevrolet Blazer K5 1991 representó la etapa final de una de las SUV más emblemáticas de General Motors antes del arribo de nuevas generaciones. Derivada de la serie C/K, combinó robustez mecánica, capacidad todoterreno y el confort de un vehículo de uso recreativo y utilitario. Su configuración de dos puertas, chasis resistente y motor V8 la convirtieron en una referencia entre las 4x4 norteamericanas. En Chile es especialmente valorada por coleccionistas y aficionados al mundo off-road.",
  legacy:
    "La Blazer K5 consolidó el concepto de SUV grande americana, mezclando trabajo, aventura y vida familiar en un solo vehículo. Su estética cuadrada, su solidez estructural y su notable capacidad fuera de camino la transformaron en un clásico de Chevrolet. Al ser la última generación del linaje original, su valor histórico y coleccionable es hoy especialmente relevante.",
  note: "Datos referenciales; motorización específica de la unidad por confirmar.",
  origin: "Estados Unidos",
  manufacturer: "Chevrolet / General Motors",
  vehicleType: "SUV utilitario deportivo",
  bodyStyle: "Wagon 3 puertas",
  seats: "5",
  drivetrain: "Motor delantero, tracción 4x4",
  engine: "V8 Small-Block OHV",
  displacement: "5.733 cm³",
  power: "aprox. 210 HP a 4.000 rpm",
  transmission: "Automática de 4 velocidades",
  production: "1973 – 1991",
  wheelbase: "2.705 mm",
  height: "aprox. 1.778 mm",
  weight: "aprox. 1.950 kg",
  topSpeed: "aprox. 160 km/h",
};

export function asSheet(input: VehicleInput): SheetData {
  return { ...input, photoUrl: null, brandLogoUrl: null };
}

