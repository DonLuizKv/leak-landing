/**
 * Datos fijos del sitio. La versión, la fecha, el tamaño, el enlace y el
 * SHA-256 del APK ya no se escriben a mano: src/release.ts los lee de la
 * última release de GitHub al compilar.
 */

/** Repositorio público cuyas releases guardan el APK (las publica `pnpm release` en la app). */
export const releasesRepo = 'DonLuizKv/leak-landing';

export const site = {
  name: 'Leak',
  tagline: 'Gestor de álbumes multimedia',
  description:
    'Leak es una app para Android que reúne tus álbumes de fotos y vídeos en una biblioteca local, con visor y reproductor nativos. Sin cuentas: tu biblioteca se queda en el teléfono.',
} as const;
