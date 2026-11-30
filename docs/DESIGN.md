# Diseño de la landing

La landing aplica el contexto de diseño de Leak (`desing_context.md`, en la carpeta raíz del proyecto) a una página web. El objetivo es que se reconozca como Leak sin copiar las pantallas de la app: una página sobria y directa cuya única acción importante es descargar el APK.

## Paleta 60 / 30 / 10

Se usa la paleta original, no la actual de la app:

| Peso | Color | HEX | En la landing |
| --- | --- | --- | --- |
| 60 % | Negro metalizado | `#121417` | Fondo, cabecera, tarjetas y pie. |
| 30 % | Gris niebla | `#D9DCE1` | Texto, iconos y bordes, con opacidad para jerarquía. |
| 10 % | Naranja fundido | `#FF5A1F` | Símbolo de marca, botón de descarga, números de los pasos, badges y decoraciones angulares. |

Todos los valores están en [`src/styles/tokens.css`](../src/styles/tokens.css). Las superficies (`--bg-card`, `--bg-card-raised`, `--bg-inset`…) son variaciones de luminosidad del negro, no colores nuevos. Los componentes solo usan tokens; los únicos HEX sueltos están en los SVG (símbolo, decoraciones y malla).

El naranja se reserva para lo que debe llamar la atención. Solo hay un botón naranja por bloque, y siempre es el de descarga.

## Tipografía

Inter Variable (`@fontsource-variable/inter`, servida desde el propio sitio). Escala tomada del contexto de diseño:

| Uso | Tamaño | Peso |
| --- | --- | --- |
| Titular del hero | 36–56 px (fluido) | 750 |
| Título de sección | 28 / 34 px | 700 |
| Título de tarjeta | 16 / 21 px | 700 |
| Texto de apoyo | 14 / 20 px | 400 |
| Metadatos | 12–13 px | 400–500 |

Títulos alineados a la izquierda, mayúsculas y minúsculas naturales y sin espaciado extra entre letras.

## Marca

`LogoMark.astro` redibuja en vector la forma angular del icono de la app (`leak/assets/branding/leak_icon.png`) con un degradado corto de naranja fundido. Según el contexto de diseño, la marca es el único sitio donde se permite un degradado naranja. `Brand.astro` añade el nombre «Leak» en peso 800 y un pequeño detalle naranja inclinado.

## Componentes

- **Tarjetas:** `--bg-card`, borde de 1 px `--border-subtle`, radio de 18 px y sombra corta. Al pasar el ratón solo cambia el borde.
- **Botón principal:** fondo naranja con texto negro metalizado. El gris sobre naranja no llega a 4.5:1 de contraste.
- **Botón secundario:** superficie oscura con borde visible.
- **Badges:** cápsulas con borde; la versión acentuada usa `--accent-soft` con borde naranja.
- **Iconos:** una sola familia lineal, trazo de 1.75 px y esquinas redondeadas, en `Icon.astro`. Sin emojis.
- **Vista previa:** `PhonePreview.astro` recrea la pantalla Biblioteca con los mismos tokens (chips, cuadrícula de dos columnas, contadores sobre las portadas, botón + y navegación inferior). Las portadas son degradados abstractos de la paleta para no mostrar contenido real ni añadir colores.
- **Decoraciones:** planos diagonales naranjas (`AngularDecoration.astro`) detrás del teléfono y del panel de descarga, y la malla ondulada de Ajustes en el pie. No capturan eventos y están ocultas a los lectores de pantalla.
- **Bloque de privacidad:** fondo ligeramente cálido, como la subtarjeta anidada de Ajustes en el mockup.

## Contenido

Lo que dice la página sigue las indicaciones de `LEAK.md`:

- No se mencionan sesiones, cuentas ni notificaciones, salvo para decir que no existen.
- Solo se nombran las fuentes EroMe, Bunkr y Turbo, y nada indica que haya un servidor propio.
- Se presenta el modo AMOLED como opción de diseño; no se mencionan temas, colores ni idiomas.
- Lo único que guarda la app es el JSON de la biblioteca, que es también la copia de seguridad.

## Accesibilidad

- Contraste: texto principal `#D9DCE1` sobre `#121417` ≈ 13:1; texto secundario (80 %) y atenuado (62 %) superan 4.5:1 sobre las superficies usadas.
- Foco visible de 2 px con separación en todos los elementos interactivos.
- Enlace «Saltar a la descarga» al inicio de la página.
- Áreas táctiles de al menos 44 px.
- `prefers-reduced-motion` desactiva transiciones y el desplazamiento suave.
- La vista previa y las decoraciones llevan `aria-hidden`; el botón de descarga anuncia versión y tamaño.

## Adaptación

Diseño pensado primero para móvil, porque la mayoría de visitas llegarán desde el teléfono que va a instalar el APK. El hero pasa a dos columnas desde 900 px, las funciones a dos columnas desde 640 px y a tres desde 960 px, y los pasos de instalación a tres columnas desde 768 px.
