/**
 * Route manifest consumed by the proxy.
 *
 * The proxy has to know whether a requested URL points at a real page.
 * A URL that matches no route at all is rendered by the global 404 page, but
 * a URL that matches a route whose page calls `notFound()` is served by an
 * upstream Next.js regression (vercel/next.js#99287) that answers with an
 * empty document. The proxy therefore rewrites those URLs to a path that
 * matches no route, so the global 404 page is used and the response carries a
 * real 404 status.
 *
 * The lists below are kept free of any editorial payload so the proxy
 * bundle stays small. `tests/routes.test.ts` asserts they stay in sync with
 * the procedure registry and the specialty catalogue.
 */

/** Every procedure slug published on the site. */
export const procedureSlugs = [
  "abdominoplastie",
  "blepharoplastie",
  "brachioplastie",
  "chirurgie-dermatologique",
  "chirurgie-fractures",
  "chirurgie-mammaire",
  "chirurgie-reconstructrice",
  "chirurgie-tumorale-maxillo-faciale",
  "chirurgie-tumorale-peau",
  "fillers-acide-hyaluronique",
  "genioplastie",
  "greffe-des-cheveux",
  "gynecomastie",
  "lipofilling",
  "lipofilling-regeneratif",
  "liposuccion",
  "lifting-cervico-facial",
  "lifting-facial",
  "mesotherapie",
  "osteotomie-bimaxillaire",
  "osteotomie-le-fort-i",
  "otoplastie",
  "peelings-medicaux",
  "prp",
  "reprise-cicatrices",
  "rhinoplastie",
  "toxine-botulique",
] as const;

/** Every specialty slug published on the site. */
export const specialtySlugs = [
  "chirurgie-dermatologique",
  "chirurgie-esthetique",
  "chirurgie-orthognatique",
  "chirurgie-reconstructrice",
  "chirurgie-traumatologique",
  "medecine-esthetique",
] as const;

/** Whether the slug is published by the procedure library. */
export function isKnownProcedureSlug(slug: string): boolean {
  return (procedureSlugs as readonly string[]).includes(slug);
}

/** Whether the slug is published by the specialty catalogue. */
export function isKnownSpecialtySlug(slug: string): boolean {
  return (specialtySlugs as readonly string[]).includes(slug);
}
