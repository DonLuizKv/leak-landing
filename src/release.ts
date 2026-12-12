/**
 * La última versión publicada de Leak, leída de GitHub al compilar el sitio.
 *
 * `pnpm release` (en el repositorio de la app) sube cada versión como
 * release de DonLuizKv/leak-landing con `leak-vX.Y.Z.apk` y, desde la 1.6.0,
 * `latest.json` con las notas. Aquí se lee la release marcada como la
 * última (la API de GitHub nunca devuelve borradores) y la página se genera
 * con su versión, fecha, tamaño, enlace y SHA-256. Al publicar una versión,
 * el script de la app lanza un despliegue nuevo para que la página la
 * muestre (ver docs/DESARROLLO.md).
 */
import { releasesRepo } from './config';

export interface Release {
  /** `1.6.0`, sin la `v` ni el `+build`. */
  version: string;
  /** Fecha de publicación (ISO 8601). */
  date: string;
  /** Tamaño aproximado, por ejemplo `58 MB`. */
  size: string;
  /** Nombre del archivo que se descarga. */
  fileName: string;
  /** Enlace directo al APK de la release. */
  apkUrl: string;
  /** SHA-256 del APK en minúsculas, o vacío si GitHub no lo da. */
  sha256: string;
  /** Página de la release en GitHub. */
  pageUrl: string;
  /** Novedades de `latest.json` (Markdown), o vacío en versiones anteriores a la 1.6.0. */
  notes: string;
}

interface GitHubAsset {
  name: string;
  size: number;
  digest?: string | null;
  browser_download_url: string;
}

interface GitHubRelease {
  tag_name: string;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
  assets: GitHubAsset[];
}

const APK = /^leak-v(\d+\.\d+\.\d+)\.apk$/;
const SHA256 = /^sha256:([0-9a-f]{64})$/;

function headers(): Record<string, string> {
  // Opcional: con un token la API permite más peticiones por hora.
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'leak-landing-build',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export function formatSize(bytes: number): string {
  return `${Math.round(bytes / (1024 * 1024))} MB`;
}

/** Las viñetas (`- …`) de las notas, sin marcas de Markdown; como mucho [max]. */
export function noteBullets(markdown: string, max = 6): string[] {
  return markdown
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- ') || line.startsWith('* '))
    .map((line) =>
      line
        .slice(2)
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/\*\*|`|__/g, '')
        .trim(),
    )
    .filter(Boolean)
    .slice(0, max);
}

/** Notas de `latest.json`; vacías si la release no lo tiene o no se puede leer. */
async function readNotes(assets: GitHubAsset[]): Promise<string> {
  const manifest = assets.find((a) => a.name === 'latest.json');
  if (!manifest) return '';
  try {
    const res = await fetch(manifest.browser_download_url, { headers: { 'User-Agent': 'leak-landing-build' } });
    if (!res.ok) return '';
    const json = (await res.json()) as { notes?: unknown };
    return typeof json.notes === 'string' ? json.notes.trim() : '';
  } catch {
    return '';
  }
}

/** La release de [data] como [Release]; falla si no tiene el APK. */
export async function toRelease(data: GitHubRelease): Promise<Release> {
  const apk = data.assets.find((a) => APK.test(a.name));
  if (!apk) throw new Error(`La release ${data.tag_name} de ${releasesRepo} no tiene un leak-vX.Y.Z.apk.`);
  const version = APK.exec(apk.name)![1];
  return {
    version,
    date: data.published_at ?? new Date().toISOString(),
    size: formatSize(apk.size),
    fileName: apk.name,
    apkUrl: apk.browser_download_url,
    sha256: SHA256.exec(apk.digest ?? '')?.[1] ?? '',
    pageUrl: data.html_url,
    notes: await readNotes(data.assets),
  };
}

async function fetchFromApi(): Promise<Release> {
  const url = `https://api.github.com/repos/${releasesRepo}/releases/latest`;
  const res = await fetch(url, { headers: headers() });
  if (!res.ok) throw new Error(`GitHub respondió ${res.status} a ${url}.`);
  return toRelease((await res.json()) as GitHubRelease);
}

interface Manifest {
  version?: unknown;
  notes?: unknown;
  pubDate?: unknown;
  apk?: { name?: unknown; url?: unknown; sha256?: unknown; size?: unknown };
}

/** La release a partir de `latest.json` (desde la 1.6.0), o null si no es válido. */
export function fromManifest(json: Manifest): Release | null {
  const apk = json.apk ?? {};
  const { version, notes, pubDate } = json;
  const { name, url, sha256, size } = apk;
  if (
    typeof version !== 'string' ||
    typeof name !== 'string' ||
    APK.exec(name)?.[1] !== version ||
    typeof url !== 'string' ||
    !url.startsWith(`https://github.com/${releasesRepo}/releases/download/`) ||
    typeof size !== 'number' ||
    typeof pubDate !== 'string'
  ) {
    return null;
  }
  return {
    version,
    date: pubDate,
    size: formatSize(size),
    fileName: name,
    apkUrl: url,
    sha256: typeof sha256 === 'string' && /^[0-9a-f]{64}$/.test(sha256) ? sha256 : '',
    pageUrl: `https://github.com/${releasesRepo}/releases/tag/v${version}`,
    notes: typeof notes === 'string' ? notes.trim() : '',
  };
}

/**
 * Primero `latest.json` de la última release: es una descarga normal de
 * github.com, sin el límite de 60 peticiones por hora de la API (las IP de
 * compilación de Vercel son compartidas). Si la última release no lo tiene
 * (las anteriores a la 1.6.0), se usa la API.
 */
async function fetchLatest(): Promise<Release> {
  const url = `https://github.com/${releasesRepo}/releases/latest/download/latest.json`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'leak-landing-build' } });
    if (res.ok) {
      const release = fromManifest((await res.json()) as Manifest);
      if (release) return release;
    }
  } catch {
    // Se intenta con la API.
  }
  return fetchFromApi();
}

let latest: Promise<Release> | undefined;

/**
 * La última release, leída una sola vez por compilación. Si GitHub no
 * responde, la compilación falla: así un despliegue nunca publica una
 * versión vieja o inventada (el despliegue anterior sigue en línea).
 */
export function getRelease(): Promise<Release> {
  latest ??= fetchLatest();
  return latest;
}
