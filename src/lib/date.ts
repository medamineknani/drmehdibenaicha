import { cacheLife } from "next/cache";

/**
 * Current year, computed once at build time and cached.
 *
 * The footer needs the year, but reading the clock during prerendering is
 * not allowed with cache components: the value would differ between the
 * prerender and the request. Caching it keeps the build deterministic and
 * the value is refreshed once a year.
 */
export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife({ stale: 60 * 60 * 24 * 365, revalidate: 60 * 60 * 24 * 365 });
  return new Date().getFullYear();
}
