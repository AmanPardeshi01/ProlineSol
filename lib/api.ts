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
