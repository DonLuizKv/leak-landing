/**
 * Datos de la versión publicada. Es el único archivo que hay que tocar al
 * sacar una versión nueva de la app (ver README, «Publicar una versión»).
 */

const version = '1.5.1';

export const release = {
  /** Versión de la app, igual que `version` en leak/pubspec.yaml (sin el +build). */
  version,
  /** Fecha de publicación (ISO 8601), igual que en leak/CHANGELOG.md. */
  date: '2026-11-30',
  /** Tamaño aproximado del APK, solo informativo. */
  size: '58 MB',
  /** Nombre del archivo que se descarga. */
  fileName: `leak-v${version}.apk`,
  /**
   * URL del APK. Por defecto apunta al asset de la release en este repositorio
   * (DonLuizKv/leak-landing); se puede sustituir en la compilación con PUBLIC_APK_URL.
   */
  apkUrl:
    import.meta.env.PUBLIC_APK_URL ||
    `https://github.com/DonLuizKv/leak-landing/releases/download/v${version}/leak-v${version}.apk`,
  /**
   * SHA-256 del APK publicado (Get-FileHash del leak-v1.5.1.apk de la release).
   * PUBLIC_APK_SHA256 lo sustituye. Si está vacío, la página no lo muestra.
   */
  sha256:
    import.meta.env.PUBLIC_APK_SHA256 ||
    '8648d834fd31104ac2039a1843d7f7a84707ae42c07daeeb25ca149308dea537',
} as const;

export const site = {
  name: 'Leak',
  tagline: 'Gestor de álbumes multimedia',
  description:
    'Leak es una app para Android que reúne tus álbumes de fotos y vídeos en una biblioteca local, con visor y reproductor nativos. Sin cuentas: tu biblioteca se queda en el teléfono.',
} as const;
