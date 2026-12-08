import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  /**
   * `better-sqlite3` is a native module: it must stay outside the bundle so
   * the prebuilt binary of the host is used at runtime.
   */
  serverExternalPackages: ["better-sqlite3"],
  experimental: {
    /*
     * The global 404 page answers every URL that matches no route, with the
     * locale, the reading direction and the site header and footer of the
     * visited language. It is enabled because the root layout of the site is
     * a dynamic segment (`app/[locale]`), which makes a per-segment
     * `not-found.tsx` unable to cover the whole application.
     */
    globalNotFound: true,
  },
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
