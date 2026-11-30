# Diseño de la landing

La landing aplica el sistema de diseño de Leak 1.5.1 (`leak/docs/DESIGN.md`, en el proyecto de la app) a una página web. Usa solo la paleta oficial **Leak**; las paletas Océano y Limón y la variante AMOLED no aparecen. La referencia visual es una captura real de la pantalla Biblioteca (`src/assets/biblioteca.jpeg`), que también se muestra en la página.

El objetivo es una página de descarga directa que se reconozca como Leak a primera vista: titulares serif grandes, micro líneas en mayúsculas, líneas finas en lugar de cajas, formas rectas o cortadas y el verde voltio solo donde hay que actuar.

## Qué se toma de `leak/docs/DESIGN.md`

«Seguir la estructura» se ha interpretado como aplicar el lenguaje de diseño de la app (paleta, tipografía, formas, espaciado, componentes y decoraciones) a las secciones de una landing. La página conserva sus secciones (cabecera, portada con botón de descarga, funciones, instalación, panel de descarga y pie) y añade una franja de fuentes. Cada sección reutiliza un patrón de una pantalla de la app:

| Sección de la landing | Patrón de la app (`leak/docs/DESIGN.md`) |
| --- | --- |
| Cabecera (`SiteHeader`) | Barra superior de la Biblioteca: `LeakLogo` a la izquierda y un `LeakIconButton` (44×44, relleno `surfaceContainer`, línea fina). El fondo es `surfaceContainerLow` al 94 % con desenfoque de 16 px, como `LeakNavigationBar`. Los enlaces llevan el subrayado verde de 2 px de `FilterTabs` al pasar el ratón. |
| Portada (`Hero`) | `PageHeading` a escala de cartel: micro línea en mayúsculas con el cuadrado verde de `SectionHeader`, titular en Instrument Serif y botón principal con esquinas cortadas. Los datos (tamaño, cuentas, edad) van en el panel de tres celdas con líneas finas y valores serif de Ajustes. Detrás, `LeakWatermark` a gran escala. |
| Captura (`AppScreen`) | Captura real en un marco recto con línea fina, la barra verde inclinada del destino activo de la navegación y un hueco girado detrás, como el collage de portadas de Explorar. |
| Fuentes (`Sources`) | «Más presencia para las fuentes» (petición de la 1.4): los nombres en serif grande sobre `surfaceContainerLowest`, separados por la barra inclinada del logotipo. |
| Funciones (`Features`) | `SettingsCard`: número «01» en micro, título serif `headlineSmall`, descripción, insignia verde con esquinas cortadas opcional y flecha ↗, separadas por líneas finas y sin caja. `SectionTitle` con la acción «Descargar →». |
| Privacidad | Aviso de vista previa del álbum: caja de línea fina con una barra verde a la izquierda. |
| Instalación (`Install`) | Índice de categorías de Explorar: celdas rellenas (`surfaceContainer`) con el número en verde voltio y en serif. |
| Descarga (`Download`) | `LeakMark` grande, insignia cortada, titular serif con «Leak» en cursiva, el panel de tres celdas de Ajustes (versión, tamaño, fecha) y el botón principal. Detrás, `LeakWatermark`. |
| Pie (`SiteFooter`) | Pie de Ajustes: `LeakMark` de 44 px, «Leak» en serif cursiva, la versión y «Gestor de álbumes multimedia» sobre `LeakWatermark`. |

## Paleta Leak

Todos los valores están en [`src/styles/tokens.css`](../src/styles/tokens.css) y salen de la sección «Paleta» de `leak/docs/DESIGN.md` (los valores exactos están en `LeakPalette.leak`, `leak/lib/core/theme/leak_palette.dart`).

| Token CSS | Valor | Token de la app | Uso en la landing |
| --- | --- | --- | --- |
| `--color-noche-berenjena` | `#2B1D2F` | `nocheBerenjena` (`surface`, `onPrimary`) | Fondo de la página, texto sobre verde, `theme-color` y favicon |
| `--color-crema-almendra` | `#E8DCC6` | `cremaAlmendra` (`onSurface`) | Texto principal, iconos, foco y `LeakWatermark` (al 7 %) |
| `--color-verde-voltio` | `#B6F500` | `verdeVoltio` (`primary`) | Botón principal, insignias, cuadrados de `SectionHeader`, barras inclinadas, números de los pasos y subrayados |
| `--bg-inset` | `#221725` | `bgInset` (`surfaceContainerLowest`) | Franja de fuentes, pie y marco de la captura |
| `--bg-nav` | `#261A2A` | `bgNav` (`surfaceContainerLow`) | Cabecera, al 94 % |
| `--bg-card` | `#33233A` | `bgCard` (`surfaceContainer`) | Botón cuadrado, celdas de los pasos y panel de descarga |
| `--bg-card-raised` | `#3B2A42` | `bgCardRaised` (`surfaceContainerHigh`) | Celda de paso al pasar el ratón |
| `--bg-input` | `#44324B` | `bgInput` (`surfaceContainerHighest`) | Definido para completar la escala; la página no tiene campos |
| `--text-secondary` | `#B3A79C` | `textSecondary` (`onSurfaceVariant`) | Texto de apoyo y micro líneas sobre tarjetas |
| `--text-muted` | `#938682` | `textMuted` | Números de sección y notas, solo sobre berenjena o `bgInset` |
| `--border-subtle` | crema al 12 % | `borderSubtle` (`outlineVariant`) | Líneas finas y divisores |
| `--border-visible` | crema al 22 % | `borderVisible` (`outline`) | Botón con borde y hueco girado de la captura |
| `--accent-soft` | voltio al 14 % | `voltioSoft` | Definido; sin uso en la página |
| `--brand-1/2/3` | `#D4FF4D` → `#B6F500` → `#8FC400` | `brandGradient` | Solo la marca (`LogoMark` y favicon) |

No se usan `error`, `viewerBackdrop` ni las superficies AMOLED, porque la página no tiene errores, visor ni modo negro puro.

**Regla 60/30/10.** Berenjena y sus superficies ocupan casi toda la página, crema es el texto y las líneas, y el verde se queda en lo que la app reserva para él: el botón principal, las insignias, la marca, la selección y los números del índice. El verde nunca es un relleno grande: las insignias miden 22 px de alto y las barras 2–3 px.

## Tipografía

Las dos familias de la app (`leak/assets/fonts`, SIL OFL 1.1) se sirven desde `public/fonts/` con sus licencias, sin dependencias externas:

- **Instrument Serif** (regular y cursiva) para titulares, valores de datos, nombres de fuentes y el logotipo. Solo tiene peso 400, así que nunca va en negrita.
- **Space Grotesk** (400, 500 y 700) para el resto.

La escala sale de `app_theme.dart`. La landing amplía los titulares para que funcionen como cartel en pantallas anchas:

| Uso en la landing | Estilo de la app | Tamaño en la landing |
| --- | --- | --- |
| Titular de la portada y «Descarga Leak» | `displayMedium` (46 / 48, −0,5) | 52–112 px, interlineado 0,94 |
| Títulos de sección | `displaySmall` (38 / 42) | 38–64 px |
| Títulos de función | `headlineSmall` (26 / 30) | 26 / 30 |
| Nombres de fuentes | `displaySmall` ampliado | 44–76 px |
| Números de los pasos | Índice de categorías | 64 px |
| Logotipo | `LeakLogo` (32, cursiva) | 32 px en la cabecera, 38 px en el pie |
| Títulos de paso | `titleLarge` (18 / 24, 500) | 18 / 24 |
| Texto | `bodyLarge` / `bodyMedium` | 16 / 24 y 14 / 20 |
| Botones | `labelLarge` (13 / 16, 500) | 13 px; 15 px en el botón grande |
| Micro líneas | `labelMedium` (11 / 14, +1,1) | 11 / 14, escritas en mayúsculas en el texto |
| Insignias | `labelSmall` (11 / 14, 700) | 11 / 14 |

## Formas y espaciado

- Radio de 2 px (`AppRadii.tile` y `control`) en tarjetas, celdas y botones con borde.
- `AppShapes.cut`: el botón principal tiene cortadas las esquinas superior derecha e inferior izquierda 10 px, y las insignias 6 px, con `clip-path`. El corte va en un `::before` para que el anillo de foco del enlace no quede recortado.
- Espaciado en unidades de 4 px (`AppSpacing`); margen lateral de 20 px en móvil (`page`) y 32 px desde 768 px.
- Iconos lineales con remates rectos, a juego con las formas sin redondeos.

## Marca y decoraciones

- `LogoMark.astro` redibuja `leakMarkPath` (la «Z» de `leak/assets/branding/leak_icon.png`) con el degradado de marca. El favicon es la misma marca sobre berenjena, sin esquinas redondeadas.
- `Brand.astro` es `LeakLogo`: marca, «Leak» en Instrument Serif cursiva color crema y la barra verde inclinada de 8×12.
- `Watermark.astro` es `LeakWatermark`: la marca en contorno crema muy tenue detrás de la portada, el panel de descarga y el pie. No capturan eventos y están ocultas a los lectores de pantalla.
- La barra verde inclinada del logotipo cierra el titular de la portada y separa los nombres de las fuentes.

## Movimiento

Solo CSS, sin JavaScript en el cliente:

- Entrada escalonada del texto de la portada (700 ms) y subida de la captura.
- El contorno de la marca de la portada se dibuja una vez al cargar.
- Al pasar el ratón: subrayado verde en la navegación y en las funciones, flecha ↗ que se desplaza y celdas de paso que pasan a `bgCardRaised`.

`prefers-reduced-motion` reduce todas las animaciones y transiciones a 0,01 ms, así que el contenido aparece en su estado final.

## Contenido

Lo que dice la página sigue `LEAK.md`:

- No se mencionan sesiones, cuentas ni notificaciones, salvo para decir que no existen.
- Solo se nombran las fuentes EroMe, Bunkr y Turbo, y nada indica que haya un servidor propio.
- Se presenta el modo AMOLED («Negro puro») como opción de diseño; no se mencionan temas, paletas ni idiomas.
- Lo único que guarda la app es el JSON de la biblioteca, que es también la copia de seguridad.
- Aviso +18 en la portada y el pie, y `noindex, nofollow` y `rating: adult` en el `<head>`.

## Accesibilidad

- Contrastes de `leak/docs/DESIGN.md`: crema sobre berenjena ≈ 11,7:1, berenjena sobre verde ≈ 12:1, `textSecondary` 6,2:1 sobre `bgCard`. `textMuted` (4,5:1) solo se usa sobre berenjena o `bgInset`, nunca sobre tarjetas.
- Foco visible de 2 px en crema en todos los elementos interactivos y enlace «Saltar a la descarga».
- Áreas táctiles de al menos 44 px.
- La captura tiene texto alternativo; la marca, las marcas de agua y los adornos llevan `aria-hidden`. El botón de descarga anuncia versión y tamaño.

## Adaptación

Pensada primero para móvil, porque la mayoría de visitas llegarán desde el teléfono que va a instalar el APK. Desde 640 px aparece la navegación de la cabecera; desde 768 px los pasos pasan a tres columnas; desde 900 px la portada y el panel de descarga pasan a dos columnas y las funciones a dos columnas. La página se ha comprobado a 360, 390, 1280 y 1440 px sin desbordamiento horizontal.
