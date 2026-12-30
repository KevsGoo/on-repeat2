/**
 * Supabase image transformations are not always enabled for the tenant, so
 * `/render/image` URLs can answer 403 FeatureNotEnabled. Public object URLs
 * serve the original asset reliably and keep the same path. This helper
 * rewrites transformed URLs at render time without touching stored data.
 */
export function displayImageUrl(url: string | null | undefined): string {
  if (!url) return "";

  if (url.includes("/storage/v1/render/image/public/")) {
    return url
      .replace("/storage/v1/render/image/public/", "/storage/v1/object/public/")
      .split("?")[0];
  }

  return url;
}
