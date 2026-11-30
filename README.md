# leak-landing

Página de descarga de **Leak**, la app para Android que reúne álbumes de fotos y vídeos en una biblioteca local con visor y reproductor nativos. Es un sitio estático hecho con [Astro](https://astro.build): una sola página, sin JavaScript en el cliente, con el botón para descargar el APK.

El diseño sigue el sistema de diseño actual de la app con su paleta oficial, **Leak** (noche berenjena, crema almendra y verde voltio), sus fuentes (Instrument Serif y Space Grotesk) y sus componentes. Las decisiones y de dónde sale cada valor están en [`docs/DESIGN.md`](docs/DESIGN.md).

## Requisitos

- Node.js 22 o superior (probado con Node 24).
- npm.

## Uso

```sh
npm install
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # genera el sitio estático en dist/
npm run preview   # sirve dist/ para revisarlo antes de publicar
npm run check     # comprueba tipos y plantillas de Astro
```

En Windows, si PowerShell bloquea `npm` por la política de ejecución, usa `npm.cmd` en su lugar.

## Estructura

```text
leak-landing/
├── astro.config.mjs        Salida estática
├── public/
│   ├── favicon.svg         Marca de Leak sobre noche berenjena
│   └── fonts/              Space Grotesk e Instrument Serif de la app, con sus licencias OFL
├── src/
│   ├── config.ts           Versión, fecha, tamaño, URL y SHA-256 del APK (lo único que cambia en cada versión)
│   ├── env.d.ts            Tipos de las variables PUBLIC_*
│   ├── assets/
│   │   └── biblioteca.jpeg Captura real de la pantalla Biblioteca (astro:assets la convierte a WebP)
│   ├── layouts/
│   │   └── BaseLayout.astro  <head>, metadatos, precarga de fuentes y estilos globales
│   ├── pages/
│   │   └── index.astro     Composición de la página
│   ├── components/
│   │   ├── SiteHeader.astro      Barra superior con LeakLogo y botón cuadrado de descarga
│   │   ├── Hero.astro            Titular serif, botón de descarga, panel de datos y marca en contorno
│   │   ├── AppScreen.astro       Captura de la Biblioteca en un marco recto
│   │   ├── Sources.astro         Franja con EroMe, Bunkr y Turbo
│   │   ├── Features.astro        Funciones como las tarjetas numeradas de Ajustes y aviso de privacidad
│   │   ├── Install.astro         Pasos para instalar el APK como el índice de categorías
│   │   ├── Download.astro        Panel de descarga con versión, tamaño, fecha y SHA-256
│   │   ├── SiteFooter.astro      Pie de Ajustes: marca, versión y aviso +18
│   │   ├── DownloadButton.astro  Botón principal con esquinas cortadas (lee config.ts)
│   │   ├── Brand.astro           LeakLogo: marca + «Leak» en serif cursiva + barra verde
│   │   ├── LogoMark.astro        LeakMark: la «Z» angular con el degradado de marca
│   │   ├── Watermark.astro       LeakWatermark: la marca en contorno crema muy tenue
│   │   └── Icon.astro            Iconos lineales de 24 px con remates rectos
│   └── styles/
│       ├── tokens.css      Paleta Leak, espaciado, formas, fuentes y movimiento
│       └── global.css      @font-face, reset, escala tipográfica, botones y secciones
└── docs/
    └── DESIGN.md           Cómo se aplica leak/docs/DESIGN.md a la landing
```

## Publicar una versión

El APK no se guarda en este repositorio (`*.apk` está en `.gitignore`). Se sube como asset de una release de este mismo repositorio, [DonLuizKv/leak-landing](https://github.com/DonLuizKv/leak-landing/releases), y la página enlaza a él. El código de la app vive en un repositorio privado aparte.

1. Compila el APK en el proyecto de la app:

   ```sh
   cd ../leak
   flutter build apk --release
   ```

   El archivo queda en `build/app/outputs/flutter-apk/` (por ejemplo, `leak-v1.5.1.apk`; el de la 1.5.1 pesa 60 275 582 bytes, unos 58 MB).

2. Actualiza `src/config.ts` con la versión de `leak/pubspec.yaml` (sin el `+build`), la fecha de `leak/CHANGELOG.md` y el tamaño aproximado del archivo.

3. Calcula el SHA-256 para que los usuarios puedan verificar la descarga:

   ```powershell
   (Get-FileHash ..\leak\build\app\outputs\flutter-apk\leak-v1.5.1.apk -Algorithm SHA256).Hash.ToLower()
   ```

   Pégalo en `sha256` de `src/config.ts` o pásalo como `PUBLIC_APK_SHA256` al compilar. Si está vacío, la página no lo muestra. El de la 1.5.1 es `8648d834fd31104ac2039a1843d7f7a84707ae42c07daeeb25ca149308dea537`.

4. Crea la release con el APK en este repositorio, `DonLuizKv/leak-landing`. El tag es la versión de la app y el nombre del asset debe coincidir con `fileName` de `src/config.ts`:

   ```sh
   gh release create v1.5.1 ../leak/build/app/outputs/flutter-apk/leak-v1.5.1.apk \
     -R DonLuizKv/leak-landing --target main --title "Leak 1.5.1" --notes-file notas.md
   ```

   Las notas deben explicar la instalación e incluir el SHA-256 y el aviso +18. No enlaces el repositorio de la app.

5. Compila y despliega el sitio (`npm run build` y sube `dist/`).

La URL por defecto es `https://github.com/DonLuizKv/leak-landing/releases/download/v<versión>/leak-v<versión>.apk`, la de `apkUrl` en `src/config.ts`. Los assets de un repositorio privado no se pueden descargar sin sesión, así que `DonLuizKv/leak-landing` tiene que ser público para que funcione la descarga. Para alojar el APK en otro sitio, usa `PUBLIC_APK_URL`.

La release de la 1.5.1 ya está publicada: [v1.5.1](https://github.com/DonLuizKv/leak-landing/releases/tag/v1.5.1).

## Variables de entorno

Son opcionales y se leen al compilar (ver `.env.example`).

| Variable | Uso |
| --- | --- |
| `PUBLIC_APK_URL` | URL absoluta del APK. Sustituye la de la release en `DonLuizKv/leak-landing`. |
| `PUBLIC_APK_SHA256` | SHA-256 del APK publicado. Tiene prioridad sobre `sha256` de `config.ts` si está definida. |

## Despliegue

`dist/` es HTML y CSS estáticos, así que sirve cualquier hosting estático (GitHub Pages, Cloudflare Pages, Netlify, Vercel). Comando de compilación: `npm run build`. Directorio de salida: `dist`.

La página lleva `noindex, nofollow` y `rating: adult` porque la app es para mayores de 18 años.
