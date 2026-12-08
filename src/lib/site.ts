const FALLBACK_SITE_URL = "https://autocity.classiccars.cl";

/** Absolute origin for the sitemap and metadata. SITE_URL overrides the public host. */
export function siteUrl() {
  const configured = process.env.SITE_URL?.trim().replace(/\/$/, "");
  const raw = configured || FALLBACK_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}
