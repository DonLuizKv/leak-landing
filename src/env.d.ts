interface ImportMetaEnv {
  /** URL absoluta del APK. Sustituye la de la release en DonLuizKv/leak-landing. */
  readonly PUBLIC_APK_URL?: string;
  /** SHA-256 del APK, para que el usuario pueda verificar la descarga. */
  readonly PUBLIC_APK_SHA256?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
