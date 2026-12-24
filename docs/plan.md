# GlamHub — reference-to-design plan

Status: original GlamHub proposal; no implementation. Read alongside [motion.md](motion.md), [client-research.md](client-research.md) and [project-plan.md](project-plan.md). This document maps visual principles into the intended experience; it does not replace the environment/setup plan.

Asset-stage update: the user subsequently authorized illustrative demo imagery while approved client photographs are unavailable. See [asset-strategy.md](asset-strategy.md) and [asset-manifest.md](asset-manifest.md) for the seven generated editorial assets, responsive exports and restrictions. The real salon interior and verified client-results slots still require genuine approved photos; earlier missing-asset fallback notes are superseded only for clearly disclosed editorial demo placements.

## Design intent

Build a warm, photographic salon website that helps visitors find a service and request an appointment quickly. Use the Silke presentation as evidence of hierarchy, composition and image treatment, while making GlamHub's copy, assets, layout and interaction choices its own.

The source remains a static [Behance presentation](https://www.behance.net/gallery/256552839/Silke-Premium-Hair-Salon-Website). A fresh check found no playable media, and the creator's portfolio search returned no Silke result. No live hover, scroll, pinning or booking behavior is verified. All motion below refers to the proposed numbered entries in [motion.md](motion.md).

## Principle mapping

| Reference principle / evidence | Original GlamHub application | Boundary / verification | Motion entries |
| --- | --- | --- | --- |
| Large portraits establish visual hierarchy | Commission/select a real GlamHub result or stylist-at-work photograph; give it substantial width and keep copy in clear negative space or an adjoining solid area | Approved salon assets are missing; do not reuse Silke's portrait or depict stock as salon work | 2–3 |
| Warm sand and dark text create calm contrast | Warm light surfaces, dark readable text and limited terracotta accents from the proposed design direction | Palette values are proposals, not sampled reference tokens or approved brand colours | 1–3 |
| Urbanist headline / Manrope body specimen labels | Use a restrained two-family hierarchy with clear mobile sizes; original heading breaks based on GlamHub copy | Confirm licenses and test actual fonts; handwritten accent font identity is unresolved | 2 |
| Oversized pale words support an editorial composition | One restrained GlamHub brand moment, outside functional text; never use decorative lettering to repeat every section title | Do not copy Silke's wordmark, handwriting or obscured headings | 2–3 |
| Spacious sections alternate with compact service rows | Let hero and gallery breathe; keep catalogue rows compact and legible with clear category headings | Section heights follow content rather than fixed screens | 4–6 |
| Photographic service cards relate imagery to offering | Use a complete text-first catalogue with a small number of relevant approved photographs adjacent to it | Do not force a photo on every service or invent services to fill a grid | 4–5 |
| Full-width salon scene shows context | Use an edge-to-edge “Inside GlamHub” photo if it actually explains the place or experience | Static normal flow; no fullscreen scene needed merely to create spectacle | 3 |
| Desktop/mobile mockups show different arrangements | Compose phones first: readable heading, action and portrait in a deliberate sequence; desktop allows asymmetry and broader image crops | Mockups prove layout intent, not responsive CSS or mobile behavior | 1–3, 8–9 |
| Small outline controls keep visual weight low | Clear labelled controls with sufficient contrast, 44px targets and immediate focus states | Avoid tiny circular booking controls and hover-only information | 7 |
| Work galleries show outcomes | Curate genuine GlamHub work with accurate service labels and image permissions | No fabricated before/after pairs, client stories or expertise claims | 6–7 |
| Reference includes prices and retail products | Remove price columns; use service selection and booking actions; omit retail commerce | No monetary values in public data, HTML, metadata, images or accessibility text | 4, 10–11 |
| Reference suggests a path toward booking | Create an accessible GlamHub demo flow with persistent service selection and a truthful result | Booking behavior is our proposal; neither the source nor this project has a verified live reservation system | 9–11 |

## Original copy and composition

All wording below is authored for this plan. It is not copied from Silke and does not create new factual claims beyond the research record.

| Section | Draft copy | Composition and access |
| --- | --- | --- |
| Hero | **Hair, beauty & nails in GTB Nagar.** Supporting line: “Explore GlamHub's services and plan your next salon visit.” Actions: **Explore services**, **Book an appointment** | Desktop: broad salon photograph with a distinct text area; mobile: heading and CTA stay easy to reach, with a separate full-width image below or alongside the short introduction |
| Catalogue | **Find your service.** Supporting line: “Browse haircuts, colour, treatments, beauty, nails and makeup.” Price note: “Contact the salon for pricing.” | Ruled service rows under category headings, direct anchors and a booking action; no forced animated tabs or horizontal scrolling |
| Work | **A closer look at our work.** | Two varied image proportions on desktop; one calm column on mobile. Publish only approved salon images; otherwise omit the claim and keep the section out of the public demo until assets are supplied |
| Salon image | **Inside GlamHub.** | Optional static full-bleed interior/process photo followed by a short factual caption, if supplied; keep the heading on a solid surface when contrast would otherwise suffer |
| Visit | **Visit us in GTB Nagar.** Action: **Get directions** | Practical address/hours block in normal flow; normalize researched address with the client before publication |
| Booking | **Plan your appointment.** “Choose a service and your preferred time.” Demo notice: “This is a demo. Your details won't be sent to the salon.” | Dedicated route or clear section reachable directly from navigation and every service; no mandatory gallery/story traversal |
| Result | **Demo complete. No appointment has been sent or reserved.** | Plain result with a way to edit/start again; no false confirmation number or simulated real availability |

The verified service categories are a starting taxonomy, not a complete menu. Preserve the researched unisex positioning. Confirm exact services, variants, descriptions and durations before declaring the catalogue complete.

## Full-bleed image plan

Use full viewport width for a photograph only when its subject benefits from scale. Keep a narrower text grid, reserve intrinsic dimensions and art-direct the crop rather than stretching an image.

| Slot | Content needed | Desktop | Mobile | Fallback |
| --- | --- | --- | --- | --- |
| Hero | Real stylist/client interaction or clearly attributable GlamHub hair result | Wide crop with room for subject and context; copy can sit on an adjoining warm surface | Purpose-made portrait/4:3 crop; text outside the image; no awkward face/hair cropping | Clear text-led hero until an approved asset exists; no borrowed Silke image |
| Inside GlamHub, optional | Interior showing the actual space, or a specific real process | Full-width band around 16:9; normal scrolling, no rounded outer page wrapper | 4:3 crop with relevant details readable; omit if the interior cannot survive the crop | Omit the section |
| Work gallery | Individually approved results with service attribution | Mixed 4:5 and 3:2 frames inside the content grid | Single column, consistent readable rhythm | Omit unsupported examples; no generated “client results” |

Deliver optimized responsive images with explicit dimensions and focal-point metadata. Prioritize the hero image; lazy-load later images. Avoid heavy image filters, artificial skin/hair retouching, decorative video and autoplay. No media is acquired or generated in this planning pass.

## Access rules

- Navigation remains available and stable; Services and booking are ordinary usable links, not animated scroll controls.
- Catalogue is reachable directly from the hero and header. All approved categories remain discoverable without watching motion or swiping a carousel.
- “Choose service” carries its stable service ID into booking; visitors can change it. Missing or unavailable selections produce an understandable recovery state.
- Prices remain absent, not merely hidden with CSS. A price enquiry never requires a reveal animation, account or payment.
- Default booking stays simulated and sends nothing. Dates are preferences, not verified slots; a future live system needs explicit client agreement and real availability.
- Mobile booking access cannot cover content or focused controls; suppress the extra bar during form entry. Keyboard and screen-reader order match the visible sequence.
- No pinned scenes are planned. Normal-flow photography and short optional reveals serve the content sufficiently.

## Build order after planning

1. Confirm menu, identity/contact/hours and image permissions. Finalize the demo/live booking boundary.
2. Establish mobile typography, semantic navigation, catalogue and booking using real content. Ensure they work without decorative motion.
3. Build the hero and optional full-bleed photo compositions using approved GlamHub assets; inspect at 390×844 and 1440×900, then intermediate widths and 200% zoom.
4. Add only the motion entries that improve hierarchy or feedback. Stable content is a valid final treatment; no scene needs animation merely to complete a checklist.
5. Test keyboard, touch, reduced motion, interrupted transitions and slow loading. Measure performance before claiming smoothness.

## Unverified or pending

- No verified live Silke URL, playable reference video, timing curve, hover behavior, scroll sequence, pinning or responsive implementation.
- Browser viewport overrides in this pass did not produce the requested dimensions; no exact-size live-reference capture is claimed. The conditional capture protocol is retained in motion.md for a valid temporal source.
- No temporal filmstrip can be extracted from the JPEG. Reanimate/ffmpeg availability does not change that limitation.
- GlamHub's approved imagery, normalized address, holiday schedule, full menu and booking rules remain client inputs.
- Font licensing, final palette, image crops, accessibility measurements and proposed motion timings need validation in the eventual implementation.
- No copied source assets, borrowed testimonials, invented service outcomes or website implementation are part of these deliverables.
