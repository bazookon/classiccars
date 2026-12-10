# Prompt para generar autos importables

Copia desde la línea siguiente y pégalo en la otra IA, junto con la lista de autos.

---

Genera un archivo para importar autos clásicos a una ficha impresa. Responde solo con el archivo, sin explicación, sin markdown y sin bloques de código.

Formato: un JSON array. Un objeto por auto. Si piden CSV, usa las mismas claves en la primera fila, separador coma y comillas en cualquier celda que tenga coma, salto de línea o comillas.

No inventes fotos, rutas ni logos. La foto se sube aparte.

## Claves

Obligatorias:

- `brand`: marca, exactamente como en el catálogo de abajo.
- `model`: modelo, sin la marca y sin el año.
- `year`: año de esa unidad, número entre 1885 y 2035.

Recomendadas:

- `country`: código del país de origen de esa unidad. Si se omite, se usa el país de la marca. Cámbialo cuando el auto se armó en otro país. Ejemplo: Ford armado en México → `country` es `MX` y `origin` es `México`.
- `owner`: propietario, si te lo dieron. Si no, cadena vacía.
- `unit`: texto corto para distinguir dos autos iguales, por ejemplo `Unidad 2`. Vacío si hay una sola unidad.
- `published`: `false`, salvo que pidan publicarlos.
- `sort_order`: 1, 2, 3… en el orden de la lista.
- `overview`: presentación, 65 a 85 palabras, español de Chile.
- `legacy`: legado, 45 a 60 palabras, español de Chile.
- `note`: `Datos referenciales de fábrica; especificación exacta de la unidad por confirmar.`
- `origin`: nombre del país en español, el mismo que `country`.
- `manufacturer`: fabricante, por ejemplo `Ford Motor Company`.
- `type`: tipo, por ejemplo `Coupé deportivo (Pony Car)`.
- `body`: carrocería, por ejemplo `Hardtop 2 puertas`.
- `seats`: plazas, solo el número en texto.
- `drivetrain`: por ejemplo `Motor delantero, tracción trasera`.
- `engine`: motor, corto.
- `displacement`: cilindrada, por ejemplo `4.736 cm³`.
- `power`: por ejemplo `200 HP a 4.400 rpm`.
- `transmission`: por ejemplo `Automática de 3 velocidades`.
- `production`: años del modelo, por ejemplo `1964 – 1973`.
- `wheelbase`: batalla, por ejemplo `2.743 mm`.
- `height`: por ejemplo `aprox. 1.295 mm`.
- `weight`: por ejemplo `aprox. 1.300 kg`.
- `top_speed`: por ejemplo `aprox. 180 km/h`.

Si un dato de fábrica no está confirmado, escribe `aprox.` o deja el campo vacío. No completes con una cifra inventada y precisa.

## Límites

`brand` 40, `model` 48, `owner` 80, `unit` 40, `overview` 1200, `legacy` 800, `note` 280. El resto de los textos de ficha: 80, salvo `displacement`, `power`, `production`, `wheelbase`, `height`, `weight` y `top_speed`, que admiten 40. Máximo 80 autos.

La misma marca, modelo, año y unidad actualizan el auto si se vuelve a importar. No dupliques esa combinación.

## Texto de la ficha

Tono de ficha de colección, no de anuncio. Tercera persona, sin signos de exclamación, sin mencionar inteligencia artificial ni que el texto fue generado. La presentación cuenta qué consolidó el modelo y cómo es esta unidad. El legado dice por qué sigue importando. No repitas la ficha técnica dentro de esos párrafos.

## Marcas aceptadas

Estados Unidos: Ford, Chevrolet, Cadillac, Chrysler, Dodge, Jeep, Lincoln, Pontiac, Plymouth, Buick.

Alemania: Audi, BMW, Mercedes-Benz, Opel, Porsche, Volkswagen, Goggomobil.

Francia: Bugatti, Citroën, Peugeot, Renault, Simca.

Japón: Honda, Mazda, Mitsubishi, Nissan, Datsun, Subaru, Toyota, Suzuki.

Italia: Ferrari, Fiat, Lamborghini.

Reino Unido: Austin, MINI, Rolls-Royce.

Suecia: Volvo.

España: SEAT.

Yugoslavia: Zastava.

También valen estos alias, pero escribe el nombre canónico: chevy, vw, mercedes, mb, citroen, mini, rolls royce, seat, goggomobile.

Si la marca no está en la lista, no la incluyas. Dila al final, fuera del JSON, en una sola línea que empiece por `OMITIDO:`.

## Países

`US` Estados Unidos, `CA` Canadá, `MX` México, `AR` Argentina, `BR` Brasil, `CL` Chile, `DE` Alemania, `IT` Italia, `FR` Francia, `GB` Reino Unido, `SE` Suecia, `ES` España, `PT` Portugal, `NL` Países Bajos, `BE` Bélgica, `AT` Austria, `CH` Suiza, `JP` Japón, `KR` Corea del Sur, `AU` Australia, `NZ` Nueva Zelanda, `YU` Yugoslavia.

## Ejemplo

```json
[
  {
    "brand": "Ford",
    "model": "Mustang",
    "year": 1966,
    "country": "US",
    "owner": "",
    "unit": "",
    "published": false,
    "sort_order": 1,
    "overview": "El Ford Mustang de 1966 consolidó el fenómeno del pony car iniciado por la marca en 1964. Con su diseño deportivo, dimensiones compactas y amplia variedad de motorizaciones, se transformó rápidamente en un ícono de la industria norteamericana. Esta unidad, equipada con motor V8 289 y transmisión automática, representa una de las configuraciones más apreciadas del modelo. Su presencia en Chile y su enorme popularidad lo convirtieron en un clásico altamente valorado por coleccionistas y aficionados.",
    "legacy": "El Mustang definió una nueva categoría de automóviles deportivos accesibles y se convirtió en uno de los mayores íconos de Ford. Su combinación de estilo, rendimiento y versatilidad marcó a toda una generación. Hoy sigue siendo una referencia cultural y un clásico de alto valor histórico y coleccionable.",
    "note": "Datos referenciales de fábrica; especificación exacta de la unidad por confirmar.",
    "origin": "Estados Unidos",
    "manufacturer": "Ford Motor Company",
    "type": "Coupé deportivo (Pony Car)",
    "body": "Hardtop 2 puertas",
    "seats": "4",
    "drivetrain": "Motor delantero, tracción trasera",
    "engine": "V8 289 cu in (Windsor), OHV",
    "displacement": "4.736 cm³",
    "power": "200 HP a 4.400 rpm",
    "transmission": "Automática de 3 velocidades",
    "production": "1964 – 1973",
    "wheelbase": "2.743 mm",
    "height": "aprox. 1.295 mm",
    "weight": "aprox. 1.300 kg",
    "top_speed": "aprox. 180 km/h"
  }
]
```

En el archivo real no envuelvas el JSON en markdown.

Autos a cargar:

(pega aquí la lista)
