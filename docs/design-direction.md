# GlamHub Salon — proposed design direction

Status: planning proposal, not an approved visual system or implemented website. Grounded in [client research](client-research.md) and the [Silke presentation](reference-analysis.md).

## Purpose and character

Help people visiting a unisex salon in GTB Nagar understand its services and request an appointment on a phone, without publishing prices. The landing page should persuade through real work; the catalogue and booking flow should make decisions easy.

**Direction: warm photographic editorial.** Large, honest hair and salon photography; quiet sand surfaces; dark sans-serif typography; a restrained terracotta accent. The signature composition is one generous portrait or salon scene paired with an oversized GlamHub wordmark, followed by a compact, well-organized service index. Keep all functional copy unobscured.

This is a reference-led proposal. Skill defaults that conflict with the supplied reference or brief—randomized palettes, forced full-screen sections, fabricated business details, mandatory decorative animation—are not adopted.

## Proposed system, not extracted tokens

| Element | Starting direction |
| --- | --- |
| Surface | Warm ivory `#F5F1EA`, sand `#E8DCC7` section accents |
| Text | Deep brown-black `#24201D`; secondary `#655B52` |
| Accent | Terracotta `#9B4535`, used sparingly; dark solid primary CTA |
| Borders | Muted warm grey for decorative rules; stronger measured contrast for controls |
| Display | Urbanist, approximately 40–52px on phones and 72–104px on wide screens; fluid sizing and balanced wrapping |
| Body / UI | Manrope, 16–18px body; 14px minimum for secondary labels; comfortable 1.5–1.65 line height |
| Spacing | 4/8px base; 20px phone gutters, 32px tablet, 48–64px desktop; content max about 1280px |
| Section rhythm | About 64–80px vertical space on phones, 96–128px desktop; content determines height |
| Media | Stable 4:5/3:4 portraits and 3:2 salon scenes; focal-point crops checked per breakpoint |
| Shape | 12–20px media corners; restrained rounded controls; no nested card wrappers |

These values are implementation starting points, not sampled Silke values or confirmed GlamHub brand colours. Check text/control contrast on actual surfaces before approval. Verify font licensing and use self-hosted WOFF2 files where permitted. No font or image assets have been installed in this pass.

Use at most two functional font families. Skip a script font unless it has a clear decorative purpose and approved provenance. Never use handwriting for service names, controls or booking instructions.

## Page and content sequence

1. **Header and hero:** brand, Services, Our work, Visit, and “Book an appointment.” Working headline: “Hair, beauty & nails in GTB Nagar.” One approved salon/result image. Short factual copy; no invented superlatives.
2. **Service catalogue:** all client-approved offerings, grouped by category. Category navigation, optional search when the menu size warrants it, service details and a clear selection action. Maintain a direct route/anchor to each category.
3. **Our work:** a small curated collection of approved salon results. Label actual services only when verified. No stock photo presented as client work and no fabricated before/after pair.
4. **Visit the salon:** normalized address, verified hours with holiday caveat, directions and contact. Keep a compact location link near the top for visitors who only need directions.
5. **Appointment flow:** accessible form or dedicated booking route, with a concise summary and clearly stated demo/request status.
6. **Footer:** verified social/contact links and applicable privacy/asset credits. Omit unknown email, partners and policies.

On phones, stack content naturally. Avoid horizontal page scrolling, forced slides and scroll hijacking. On desktop, use varied image and text proportions without changing the document's reading order. A mobile booking bar may appear after the hero CTA leaves view; reserve its height plus safe-area inset so it never covers content or keyboard focus.

## Catalogue behavior and hidden prices

- Model every service with a stable ID, category, name, description, optional confirmed duration/variants, booking eligibility and source/approval status.
- Keep provenance and internal approval notes in editorial data; do not render them as product clutter.
- Treat published prices as absent data: no monetary fields in public JSON, HTML, structured data, accessible names, screenshots or images. CSS hiding is insufficient.
- Use one concise explanation: “Contact the salon for pricing.” Final wording needs client confirmation.
- A service action preselects that service in booking. Allow editing the selection and an “I'm not sure yet” consultation request only if the client supports it.
- Define empty category, no search matches, unavailable service and long-name states. Never invent menu items to fill a layout.
- The current evidence supports category planning only. A full catalogue cannot be certified until the client's full menu is reconciled.

## Booking proposal

Default for this demo: a local simulation with no network submission and no stored personal details. The page must make this clear before data entry. It must never show a false live reservation.

Proposed sequence: choose service → preferred day/time → contact details → review → demo result. Fields: service, preferred date, preferred time, name, phone, optional note. Timezone is Asia/Kolkata. Only collect additional information when it serves the confirmed booking process.

The preferred time is a request, not an available slot. Do not derive staff capacity from opening hours. Future live choices are (a) a client-confirmed WhatsApp handoff or (b) an established scheduling provider with real availability. Confirm the choice before wiring the demo to the salon.

Required states: pristine, edited, invalid, past date, missing service, closed/unavailable time when rules are known, review, submitting for a future live flow, success/request pending, failure/retry and WhatsApp unavailable fallback. Preserve entered data during correctable errors, prevent duplicate real submissions, and distinguish “message prepared,” “request sent” and “appointment confirmed.”

Suggested demo result: “Demo complete. No appointment has been sent or reserved.” Real request wording, if later authorized: “Appointment requested. The salon will confirm your time.”

## Motion proposal

No reference motion was measured. These are optional, original starting values:

| Element | Proposed motion | Reduced motion |
| --- | --- | --- |
| Hero copy | Once-only opacity/translateY, 12px travel, 450–600ms, ease-out | Immediately visible |
| Gallery media | Short opacity reveal, 300–450ms, once per item | Static |
| Buttons / links | 150–200ms colour/opacity feedback; optional subtle press transform | Immediate feedback |
| Booking step | Brief 150–200ms opacity transition without delaying focus | Immediate state change |

Prefer CSS for simple feedback. Add GSAP only if the approved sequence needs it; add ScrollTrigger only for discrete, useful reveals. Register plugins once, scope animations, revert on teardown and respect `prefers-reduced-motion`. Content must remain readable when JavaScript fails.

Do not animate layout properties, use `transition: all`, update React state per frame, add persistent blanket `will-change`, pin the service catalogue or run perpetual decorative loops. Measure performance on a representative phone before claiming smoothness.

## Quality bar for implementation

- Keyboard-accessible navigation, service selection and booking; clear focus that sticky elements cannot cover.
- Semantic headings, landmarks, labels and buttons; useful image alt text; decorative imagery hidden appropriately.
- At least 44×44 CSS-pixel interactive targets as a project target; readable 16px form text; normal zoom preserved.
- Normal text contrast at least 4.5:1, large text and meaningful control boundaries at least 3:1 where applicable.
- Inline form errors associated with fields, announced result status, predictable focus after step changes; no placeholder-only labels.
- Responsive media dimensions, meaningful mobile crops, eager loading for the main image and lazy loading below the fold.
- Test at 320/390/768/1024/1440px, landscape, 200% zoom, keyboard-only and reduced motion. Check real content extremes.
- Performance targets: LCP ≤2.5s, CLS ≤0.1, INP ≤200ms. These are future acceptance targets, not measured results.

## Pending choices

Approved logo/assets; complete menu; brand colour confirmation; booking destination and demo/live boundary; language needs; deployment platform. Do not let these unknowns become fabricated content.
