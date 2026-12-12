# Desarrollo de la landing

Cómo trabajar en este repositorio: la página de descarga de Leak, un sitio estático hecho con [Astro](https://astro.build) (una sola página, sin JavaScript en el cliente). El diseño sigue la paleta oficial **Leak** de la app; las decisiones están en [DESIGN.md](DESIGN.md).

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
│   ├── config.ts           Repositorio de las releases y textos del sitio
│   ├── release.ts          Lee la última release de GitHub al compilar (versión, tamaño, enlace, SHA-256, novedades)
│   ├── env.d.ts            Tipos de las variables de entorno de la compilación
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
│   │   ├── Download.astro        Panel de descarga con versión, tamaño, fecha, SHA-256 y novedades
│   │   ├── SiteFooter.astro      Pie de Ajustes: marca, versión y aviso +18
│   │   ├── DownloadButton.astro  Botón principal con esquinas cortadas (lee release.ts)
│   │   ├── Brand.astro           LeakLogo: marca + «Leak» en serif cursiva + barra verde
│   │   ├── LogoMark.astro        LeakMark: la «Z» angular con el degradado de marca
│   │   ├── Watermark.astro       LeakWatermark: la marca en contorno crema muy tenue
│   │   └── Icon.astro            Iconos lineales de 24 px con remates rectos
│   └── styles/
│       ├── tokens.css      Paleta Leak, espaciado, formas, fuentes y movimiento
│       └── global.css      @font-face, reset, escala tipográfica, botones y secciones
└── docs/
    ├── DESARROLLO.md       Este documento
    ├── DESIGN.md           Cómo se aplica el sistema de diseño de la app a la landing
    └── assets/banner.svg   Cabecera del README
```

## Versión que muestra la página

La página no lleva la versión escrita a mano. Al compilar, `src/release.ts` lee la release marcada como la última de este repositorio (los borradores nunca salen):

- Primero `latest.json` (`releases/latest/download/latest.json`), que `pnpm release` sube desde la 1.6.0 con la versión, la fecha, el tamaño, el enlace, el SHA-256 y las novedades. Es una descarga normal de github.com, sin el límite de la API.
- Si la última release no lo tiene, la API de GitHub (`/repos/DonLuizKv/leak-landing/releases/latest`): la versión y el enlace salen del asset `leak-vX.Y.Z.apk`, y el tamaño y el SHA-256, de sus datos. Sin token, la API permite 60 peticiones por hora por IP.

Si GitHub no responde o la release no tiene el APK, la compilación falla a propósito: el despliegue anterior sigue en línea y la página nunca muestra una versión vieja o inventada.

## Publicar una versión

Las versiones las publica `pnpm release` desde el repositorio de la app (ver `leak/docs/DESARROLLO.md`): crea la release en este repositorio con el APK y `latest.json`. El APK no se guarda en git (`*.apk` está en `.gitignore`). Este repositorio tiene que ser público para que se pueda descargar sin sesión.

Después de cada release hay que volver a desplegar la página para que la muestre, porque es estática:

- **Automático:** crea un *Deploy Hook* en Vercel (Settings → Git → Deploy Hooks, rama `main`) y guarda su URL en la variable de entorno `LEAK_LANDING_DEPLOY_HOOK` del equipo desde el que publicas. `pnpm release` la llama al terminar.
- **A mano:** *Redeploy* en Vercel, o `pnpm build` y sube `dist/`.

Si cambias de equipo, sigue «Preparar un equipo para publicar» en `leak/docs/DESARROLLO.md`: explica cómo mover la clave de firma, la sesión de GitHub y la URL del Deploy Hook.

## Variables de entorno

Son opcionales y se leen al compilar (ver `.env.example`).

| Variable | Uso |
| --- | --- |
| `GITHUB_TOKEN` | Token de GitHub para leer la release con un límite de peticiones mayor. Sin él, la API permite 60 peticiones por hora. |
## Despliegue

`dist/` es HTML y CSS estáticos, así que sirve cualquier hosting estático (GitHub Pages, Cloudflare Pages, Netlify, Vercel). Comando de compilación: `npm run build`. Directorio de salida: `dist`.

La página lleva `noindex, nofollow` y `rating: adult` porque la app es para mayores de 18 años.
