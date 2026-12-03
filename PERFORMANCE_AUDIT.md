# Rio Dental website — mobile speed and performance audit

**Audit dates:** 17–18 November 2026 · **Current status:** Rechecked after the Orthodontics page consolidation; website remains unpublished.

## Executive summary

The 17 November pre-content Lighthouse mobile pass scored **97–99/100 across the six pages then in the site**. After the 18 November homepage and service-detail changes, the production-build mobile scores were 98 on Home and 96–97 on Services. The most recent recheck, after removing the standalone Orthodontics page and navigation entry, measured Home at **98/100 performance and 100/100 accessibility**, and Services at **96/100 performance and 98/100 accessibility** (three runs each). Median LCP was **2.335 seconds on Home** and **2.629 seconds on Services**. CLS remained **0.000** on both. Lighthouse’s color-contrast audit passed on both routes.

The latest page-load transfer totals were **244.084 kB on Home** and **288.318 kB on Services** (decimal units: 1 kB = 1,000 bytes). The representative Veneers detail-page sample from the previous content-update check measured **98/100 performance, 100/100 accessibility, 2.276 seconds LCP, 0.000 CLS, and 170.611 kB transfer**; that detail page was not changed by the later navigation consolidation. The current initial JavaScript entry after the route removal is **272.15 kB raw / 83.46 kB gzip**, compared with about 356.3 kB / 108.5 kB gzip before removal of unused providers and the public runtime-config request.

The follow-up is not a full Lighthouse run on all 36 treatment-detail URLs. Their generated static HTML, route declarations, and image assets were checked separately.

## Method and limitations

Measurements used the built static production site served locally with gzip-enabled text assets, not the development server, using Lighthouse **12.8.2** and Chromium **156.0.8078.73**. The simulated mobile profile was **412 × 823 CSS pixels at DPR 1.75**, 150 ms RTT, 1.638 Mbps downlink, and 4× CPU slowdown.

The latest Home and Services results use the median of three runs each. The individual samples and earlier baseline/content-update measurements are preserved in [the Lighthouse data CSV](./PERFORMANCE_AUDIT_DATA.csv). The representative Veneers detail result is a single run from the preceding content-update check, not a 36-page aggregate.

These are **local lab measurements**, not real-user field data. The site remains unpublished, so there is no public PageSpeed/CrUX report or real-user INP measurement. Lighthouse TBT is a lab responsiveness indicator, not a replacement for INP. Actual results vary with device, network, location, and published hosting.

## Historical route results

The table below preserves the original 17 November comparison against the first performance-optimization build, before the 18 November homepage/content update. The Orthodontics row is historical: that standalone page has since been removed, with its services retained on the Services page.

FCP, LCP, and TBT are milliseconds; transfer is decimal kB. Repeated Home and Services results use medians.

| Route/profile | n (before → first optimized build) | Performance score | FCP (ms, before → after) | LCP (ms, before → after) | TBT (after, ms) | CLS (after) | Transfer (kB, before → after) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Home — mobile | 3 → 3 | 86 → 98 | 1,804.3 → 1,353.5 | 3,981.5 → 2,330.3 | 2.5 | 0.000 | 665.494 → 241.781 |
| Services — mobile | 1 → 3 | 88 → 97 | 1,803.3 → 1,429.9 | 3,755.0 → 2,555.8 | 20.0 | 0.000 | 708.726 → 351.546 |
| Orthodontics — mobile (page since removed) | 1 → 1 | 91 → 99 | 1,804.9 → 1,427.8 | 3,307.3 → 1,728.3 | 14.0 | 0.000 | 433.970 → 154.009 |
| About — mobile | 1 → 1 | 92 → 99 | 1,803.1 → 1,428.3 | 3,154.7 → 1,879.0 | 12.0 | 0.000 | 389.580 → 182.194 |
| Contact — mobile | 1 → 1 | 92 → 99 | 1,802.5 → 1,427.9 | 3,153.8 → 1,653.5 | 16.4 | 0.000 | 389.580 → 132.063 |
| Privacy — mobile | 1 → 1 | 92 → 99 | 1,803.5 → 1,428.3 | 3,155.3 → 1,653.9 | 0.0 | 0.000 | 389.580 → 131.471 |
| Home — desktop | 1 → 1 | 71 → 100 | 1,808.3 → 324.0 | 3,762.5 → 506.1 | 0.0 | 0.000 | 582.778 → 271.561 |

## Latest results after Orthodontics-page removal

The standalone page was removed from the public route manifest and navigation; the Orthodontics category remains on Services. Home and Services were remeasured on the same production-build mobile profile, three times each.

| Route | n | Performance | Accessibility | FCP (ms) | LCP (ms) | Speed Index (ms) | TBT (ms) | CLS | Transfer (kB) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Home — mobile | 3 | 98 | 100 | 1,356.385 | 2,334.577 | 1,356.385 | 1.000 | 0.000 | 244.084 |
| Services — mobile | 3 | 96 | 98 | 1,428.216 | 2,628.749 | 1,589.554 | 11.000 | 0.000 | 288.318 |

The previous content-update run on a representative Veneers detail page scored 98 performance and 100 accessibility, with 1,439.632 ms FCP, 2,276.359 ms LCP, 0.000 CLS, and 170.611 kB transfer. Its data remains in the CSV; no separate run was needed for this navigation-only change.

## Optimizations and remaining observations

- Added responsive image candidates at **384, 640, 768, 1024, and 1280 px** with page- and grid-specific `sizes` hints. Non-critical imagery remains lazy-loaded; only the Home hero and first Services card are prioritized.
- Limited the consultation/X-ray hero preload to Home and Services rather than requesting it on unrelated routes.
- Added responsive **1×, 2×, and 3× WebP variants** of the supplied transparent clinic logo while keeping the visible Rio Dental wordmark.
- Kept Home eagerly available and split secondary pages into route chunks. Removed unused toast, tooltip, theme, tRPC, and React Query provider startup code; public routes do not use their authenticated/data-query features.
- Removed the unused `/api/platform/config.js` request from the public HTML shell after confirming no shipped route depends on the login/config helpers. Appointment requests continue to use WhatsApp.
- The 17 November non-speed checks scored SEO 100 and Best Practices 96 on Home and Services. The first accessibility checks scored 95 on Home and 93 on Services and flagged contrast pairs. After the 18 November readability changes, the latest checks scored 100 accessibility on Home and 98 on Services; Lighthouse’s color-contrast audit passed on both.
- In the inspected content-update Services run before the final navigation-only change, the first consultation/X-ray card image was the LCP element. Lighthouse attributed 2,152.4 ms (82%) of the 2,629.9 ms LCP to render delay; image load time was 12.4 ms, and the image already used eager loading and high fetch priority. The remaining LCP opportunity is therefore primarily initial-render work, not simply further image compression; any such experiment should be benchmarked separately.

No public deployment was performed. Re-run field, CDN, and physical-device checks only after the clinic authorizes publication.
