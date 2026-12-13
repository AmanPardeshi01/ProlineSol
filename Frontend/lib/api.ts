/**
 * Base path of the PHP backend. On Hostinger the backend sits in
 * public_html/backend, on the same domain as the static storefront, so the
 * default needs no CORS configuration. Override with NEXT_PUBLIC_API_BASE at
 * build time if the backend lives elsewhere.
 */
export const API_BASE = (process.env.NEXT_PUBLIC_API_BASE || "/backend").replace(/\/+$/, "");

/** Builds an absolute-path URL to a backend endpoint, for example apiUrl("api/order.php"). */
export function apiUrl(path: string): string {
  return `${API_BASE}/${path.replace(/^\/+/, "")}`;
}

/** Origin of the backend when it is on another address (local development). Empty for same-domain hosting. */
const API_ORIGIN = /^https?:\/\//.test(API_BASE) ? new URL(API_BASE).origin : "";

/**
 * Resolves an image path returned by the backend. The backend returns paths such as
 * "/Backend/uploads/products/x.jpg", which must be requested from the backend origin.
 * Full URLs are returned unchanged.
 */
export function assetUrl(path: string | undefined): string | undefined {
  if (!path) return undefined;
  if (/^https?:\/\//.test(path)) return path;
  return path.startsWith("/") ? `${API_ORIGIN}${path}` : path;
}
