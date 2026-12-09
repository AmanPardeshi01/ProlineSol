/**
 * Static export: `npm run build` writes the storefront to out/, which is uploaded
 * to Hostinger public_html. Redirects (for example /projects to /products) and
 * clean URLs are handled by public/.htaccess because static exports cannot run
 * redirects() or server code.
 *
 * Dynamic data (products, cart submissions, enquiries) comes from the PHP
 * backend. See lib/api.ts.
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  ...(process.env.NODE_ENV === "production" ? { output: "export" } : {}),
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
