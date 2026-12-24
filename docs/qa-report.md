# GlamHub Salon — Final QA Report

Date: 24 December 2026  
Local preview URL: `http://localhost:3000` (`npm run start -- -p 3000`)  
Deployment status: Local build only — not deployed publicly.

## 1. Build, Typecheck & Lint

| Check | Command | Result | Notes |
| --- | --- | --- | --- |
| TypeScript | `npm run typecheck` (`tsc --noEmit`) | Passed | 0 errors |
| Production build | `npm run build` (`next build`) | Passed | Route `/` static prerendered; `First Load JS` = `181 kB` |
| Built-in Next.js type/lint pass | Included in `next build` | Passed | `✓ Linting and checking validity of types` |
| Standalone ESLint CLI | `npm run lint` (`next lint`) | Not configured | `eslint` / `.eslintrc` not installed in `devDependencies`; relies on `tsc` + `next build` |

## 2. Responsive & Visual Inspection (`1440×900` & `390×844`)

Section screenshots were captured and visually inspected across:
- Hero (`#top`)
- Salon Introduction (`Hair, beauty and nails in GTB Nagar.`)
- Digital Service Catalogue (`#services`)
- Signature Salon Focus (`FeaturedEditorial`)
- Style Inspiration Gallery (`#gallery`)
- About Section (`#about`)
- Appointment Request Flow (`#book`)
- Visit & Footer (`#visit`, `<footer>`)

Multi-width automated checks (`320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1440px`) confirmed:
- `0` horizontal overflow (`scrollWidth === innerWidth` at every width)
- `0` undersized touch targets (`< 44px`) across header, catalogue, booking, and CTA controls
- Responsive `<picture>` art direction active (`*-mobile-*.webp` below `768px`; `*-desktop-*.webp` at `768px+`)
- `0` console errors or uncaught page errors
- `0` broken visible images (`17/17` loaded on desktop; `9/9` visible images loaded on mobile, with desktop-only category thumbnails intentionally hidden via `display: none` so mobile does not download them)

## 3. Functional, Accessibility & Motion QA

| Area | Test | Result |
| --- | --- | --- |
| Navigation | Anchor links (`#services`, `#gallery`, `#about`, `#visit`, `#book`), mobile drawer open & `Escape` close | Passed |
| Keyboard navigation | Initial `Tab` lands on `Skip to main content`; `Enter` toggles `Service details` (`aria-expanded="true"`) | Passed |
| Catalogue search | Searching `"Nanoplastia"` filters to `1 service shown`; `"xyz-empty"` renders empty state; `"Clear search and filters"` restores all `17` services | Passed |
| Category filters | Filtering by `"Hair colour"` isolates that category cleanly | Passed |
| Booking prefill | Clicking `"Book This Service: Balayage"` preselects `balayage` in `#booking-service` and focuses the booking section | Passed |
| Form validation | Past date (`2020-01-01`) and invalid phone (`123`) trigger inline errors and `role="alert"` summary | Passed |
| Appointment request flow | Valid details → `Review Request` → `Submit Request` displays `"Demo complete. No appointment has been sent or reserved."` | Passed |
| Cancellation & repeat | `Cancel` clears form with status feedback; `Book Another Request` supports repeat submission | Passed |
| Contact links | Verified `tel:+919372482744`, `wa.me/message/ZEZJVCMZ6ONTC1`, Google Maps, and `@glamhub_salon` Instagram links | Passed |
| Reduced motion | `prefers-reduced-motion: reduce` keeps all editorial/gallery blocks immediately visible (`opacity: 1`) | Passed |

## 4. Motion Review (`docs/motion.md`) & Reference Comparison

- **Reference media limitation**: As recorded in [motion.md](file:///Users/developer/salon/docs/motion.md) and [reference-analysis.md](file:///Users/developer/salon/docs/reference-analysis.md), the Behance Silke reference is a static `1401×18132` JPEG with zero playable video or live implementation, so temporal frame comparison via `reanimate` against a live Silke video is not applicable.
- **Implemented entries**:
  - Entry 1 (Header): Stable sticky header with subtle border transition.
  - Entry 2 (Hero): Once-only `500ms` fade/translate on copy; hero portrait stays static (`0ms`).
  - Entry 6 (Gallery & Editorial): One-shot `IntersectionObserver` reveals; subtle `yPercent` parallax dynamically loaded via GSAP `ScrollTrigger` on desktop (`>= 1024px`) only.
  - Entry 7 (Buttons & Links): CSS `transform`/`opacity`/color hover and press feedback.
  - Entry 8 & 9 (Mobile Menu & Sticky Bar): Framer Motion `AnimatePresence` (`160–180ms`), `overscroll-behavior: contain`, safe-area inset.
  - Entry 10, 11 & 12 (Booking, Errors, Visit & Footer): Step fade (`160ms`) without delaying focus; instant validation errors (`0ms`); Visit and Footer deliberately still (`0ms`).

## 5. Performance Summary

Measured via Playwright `PerformanceObserver` on `http://localhost:3000`:
- **Mobile (`390×844`, `4×` CPU throttle)**: `FCP = 136 ms`, `LCP = 136 ms`, `CLS = 0`, interaction latency `= 1 ms`.
- **Desktop (`1440×900`)**: `FCP = 24 ms`, `LCP = 24 ms`, `CLS = 0`, interaction latency `= 10 ms`.
- **Limitation**: `lighthouse` CLI is not installed in the host environment, and `localhost` testing does not include real mobile network/TLS latency.

## 6. Unverified Client Information & Remaining Limitations

Before public launch, the client must confirm:
1. **Complete service menu & categories**: The 8 categories and 17 items are draft/provisional based on public Google/Instagram listings; `Nail Extensions` and `Bridal Makeup Enquiry` remain unconfirmed candidates.
2. **Real photography (`GH-01`–`GH-08`)**: All 7 images on the demo site are illustrative generated assets with visible disclosures; real client work and the salon interior (`GH-08`) are pending client-approved photography.
3. **Booking & WhatsApp destination**: Booking is currently a local demo (`NEXT_PUBLIC_SALON_WHATSAPP_NUMBER` is unset). Confirm the WhatsApp recipient or scheduling backend before going live.
4. **Address, hours & pricing policy**: Confirm normalized address wording (`Sardar Nagar 4` / `4, Koliwada`), public holiday hours, and final `"Contact the salon for pricing."` wording.
