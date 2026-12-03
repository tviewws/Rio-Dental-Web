

## Search-visible treatment routes

Keep the project static-only. After Vite builds the client, `scripts/prerender-service-pages.mjs` will read the same service-detail JSON used by React and emit meaningful initial HTML for each of the 36 known treatment URLs under `dist/public/services/<slug>/index.html`. The generated pages will include the treatment body copy, route-specific title and description, Open Graph title/description/site-name/type, a Twitter summary card, and a topic image before application JavaScript runs. Retain the lazy React route for client-side navigation and missing-slug handling. Do not enable the server feature. Until the clinic configures its real public domain, omit absolute canonical, `og:url`, and `og:image` tags rather than guessing an origin.

This adds `client/src/data/serviceDetails.json` as the shared content/image/source source of truth, `client/src/data/serviceDetails.ts` as its typed React adapter, and `scripts/prerender-service-pages.mjs` as the deterministic post-build static generator; `package.json` invokes the script from `build:static`.


## Consolidate orthodontics into Services

Retire the standalone `/orthodontics` content page and remove its public navigation entry. Keep the Orthodontics category and all existing orthodontic treatment links in `client/src/data/site.ts`, where the full Services page displays them at `#orthodontics`. Point the footer’s Orthodontics shortcut to `/services#orthodontics`, and keep a lightweight client-side redirect from legacy `/orthodontics` URLs to that Services section. Remove the now-unused `Orthodontics.tsx` page component, remove only the standalone-page declaration from `manus-routes.json`, and preserve all 36 treatment-detail URLs.


## Page transition behavior

Use React’s transition state with Wouter’s supported `Switch` location override so the current route can remain visible while the next lazy page resolves. Fade the outgoing view gently and fade the incoming route into place. Replace the visible text fallback with a page-shaped, text-free CSS skeleton that appears only after a short delay if the route is still pending. Keep a visually hidden status for assistive technology, honor the existing `prefers-reduced-motion` rule, and defer the shared layout’s scroll restoration until the new route is committed so route and in-page-anchor navigation continue to behave correctly. No new animation dependency is needed.

## Owner-provided clinic photography
All 21 owner-approved photos are preserved as responsive WebP variants with original proportions and accurate, non-procedure-specific alt text. The About page includes a labeled gallery of the clinic, team, diagnostic setting, chairside care and pediatric environment; the lead About image now uses the clinic team. The photo-by-photo mapping is recorded in `CLINIC_PHOTO_MAP.md`. Keep stock imagery for treatment pages where none of the clinic photos clearly shows the relevant procedure. The site remains unpublished.
