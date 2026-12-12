/**
 * Variables de entorno de la compilación (Node). El proyecto no instala
 * @types/node; solo se usa `process.env` en src/release.ts.
 */
declare const process: {
  readonly env: {
    /** Token de GitHub opcional para leer la última release con un límite de peticiones mayor. */
    readonly GITHUB_TOKEN?: string;
  };
};
