# GlamHub — visual asset strategy

## Art direction

**Premium Mumbai beauty editorial:** warm directional light, tactile fabrics and surfaces, expressive natural hair, believable skin texture and specific beauty details. Preserve pores, fine facial hair, cuticles and irregular strands. Use shadow and composition for drama rather than smoothing skin or adding orange colour casts.

The client currently has no approved photos available and has authorized licensed stock or custom-generated editorial imagery for the demo. The asset package therefore separates **illustrative demo imagery** from **verified salon photography**. Generated images are never client results, testimonials, before/after evidence, staff portraits or photographs of the actual salon.

## Source priority and truthfulness

1. Client-owned originals with documented website permission are preferred. Record photographer copyright/licence, identifiable people's consent where needed, permitted edits, channels and any expiry. A client sending a file does not automatically establish every permission.
2. Use commercially licensed stock with an editorial photographic style when it fits the composition. “Editorial style” is not the same as an “editorial use only” licence; this is a promotional website. Save the exact asset page, creator, downloaded master, licence/receipt and review date before deployment.
3. Use tracked generated visuals for gaps, as now authorized. Preserve the prompt, generation method, original file, derivative dimensions and usage limits. These have no camera provenance or real model/client relationship. Do not call them stock, commissioned photography or universally copyright-cleared.
4. The real interior slot remains empty until a genuine approved photograph arrives. Do not substitute an imagined salon under “Inside GlamHub.” Use a text-led visit block meanwhile.

Visible demo disclosure near the editorial collection: **“Editorial imagery created for this demo. Not GlamHub client results.”** Use a concise adjacent “Illustrative image” caption where an isolated service image could be mistaken for work performed by the salon. A footer-only disclosure or filename is insufficient when the context implies a result. The future “Our work” component accepts verified client images only; demo imagery belongs in “Style inspiration” or factual service introductions.

## Curated eight-slot list

| ID | Asset and composition | Placement and text-safe area | Desktop / mobile art direction | Source and replacement |
| --- | --- | --- | --- | --- |
| GH-01 | Hero beauty portrait; three-quarter gaze, natural waves, tactile sand blouse; subject right, quiet backdrop left | Hero only, not portfolio; desktop copy stays within left ~35%, away from hair and face | 3:2 desktop; separate 4:5 crop anchored on face/hair at right; mobile copy outside image | Generated illustrative demo; replace with commissioned/client-approved editorial portrait |
| GH-02 | Haircut/styling close-up; side/back angle of a man's wavy hair, comb and a partially visible stylist hand | Haircut introduction; never overlay text on the hairline or tool | 3:2 wide detail; 4:5 crop retaining the comb, temple and contact point | Generated illustration; replace with permitted real styling-process image |
| GH-03 | Balayage detail; rear three-quarter view, caramel ribbons through dark waves, face off frame | Colour introduction/inspiration; no before/after or result caption | Portrait 4:5 target; focus on root-to-end transition; mobile retains full colour story | Generated illustration; replace with colour-accurate approved salon work |
| GH-04 | Treatment texture; curved damp hair over oatmeal towel, subtle cream and water detail | Small treatment material study; text alongside, no benefit/result claims | 3:2 macro; separate 4:5 detail crop with towel context | Generated material study; replace with real process/detail photo |
| GH-05 | Nail art macro; relaxed hand, oblique top-down view, restrained terracotta/ivory linework | Nail inspiration; no claim that this exact art is offered | 4:5 target; crop preserves all visible nail tips and believable anatomy; no lettering on fingers | Generated illustration; replace with approved nail-work macro |
| GH-06 | Bridal makeup editorial; lowered gaze, warm light, deep red fabric and restrained antique-gold accent | Editorial concept library; not a bridal service card until the client confirms that offering | 4:5 target; keep eye, cheek, lip and earring intact; mobile text outside | Generated illustration; makeup is verified, bridal packages are not |
| GH-07 | Skincare detail; side-angle cheek/temple and cosmetic brush, real-looking skin texture | Facial service introduction, not medical content or treatment proof | 3:2 close-up; dedicated 4:5 crop retaining brush contact and eye/cheek context | Generated illustration; replace with approved non-medical facial process image |
| GH-08 | Actual salon interior; wide corner view showing stations, mirrors and lived-in working atmosphere | Visit / “Inside GlamHub,” only after real file and permission are supplied | 16:9 desktop full bleed; separately shot 4:3 mobile view; no fake spatial reconstruction | **Client photo required. No generated or stock stand-in representing the real salon** |

Actual source dimensions and final exports are recorded in [the manifest](../assets/manifest.json). The crop ratios above are briefs, not invented source-file measurements. Alt text is finalized against the delivered image; the manifest distinguishes illustrations and pending real assets.

## Rhythm rather than a stock grid

Use one dominant hero, a text-first catalogue with two or three relevant details, and an occasional larger image break. Keep the eight assets as a library, not eight identical cards or eight images in the first viewport. Alternate a wide process detail, a vertical colour image and a small macro. Avoid repeating front-facing faces. Include the unisex styling image deliberately so the whole site is not framed as women's hair only.

Full bleed is reserved for the hero when its crop supports it and the future real interior. Macros stay contained so nails and skin do not become overwhelming. Keep headline text on a solid adjoining surface when the image cannot provide a safe contrast area. Never move text across a face in response to screen width.

No floating products, beauty-product towers, fake salon branding, pink gradient overlays, cartoon tools, cloned faces, impossible fingers or hair that merges into fabric. Do not recolour actual balayage results merely to match the page palette.

## Responsive delivery and optimisation

- Retain original masters outside the eventual public directory. Serve only derivatives selected by the manifest. Do not ship the masters, prompts or private permission documents in a public bundle.
- WebP is the baseline output supported by the installed ffmpeg encoder. Use AVIF only after encoder/browser verification and visual comparison show a worthwhile saving; a codec label alone is not an optimisation.
- Hero desktop widths: 768, 1152 and 1536 where the master supports them. Mobile portrait widths: 390, 585 and 780, without upscaling. Detail images: 480, 800 and 1200, capped at source/crop size.
- Hero budget: desktop largest derivative **≤220 KiB**, mobile 780px **≤130 KiB**. Other derivatives target **≤150 KiB**. Record actual bytes; reduce quality/resolution only after checking hair strands, dark gradients, skin and nail edges.
- Use `<picture>` for mobile art direction, with portrait sources below the chosen layout breakpoint. Set appropriate `srcset`/`sizes`, intrinsic width/height or aspect ratio, and verify the browser's `currentSrc` in the eventual app.
- The hero image is eager, `fetchpriority="high"`; below-fold images use native lazy loading and async decoding. Do not preload desktop and mobile hero alternatives simultaneously.
- At 390px, select 390/585/780 according to effective DPR; on desktop use the actual displayed width, not an unconditional 100vw for contained details. Do not force 3× sources when the quality/byte budget is worse.
- Conversion removes nonessential EXIF, GPS and embedded thumbnails. Store provenance in the manifest and sidecars, and preserve any required content credentials separately; never rely on stripped image metadata as the only disclosure.
- Masters and previews are reference material, not website implementation. The user explicitly requested image optimisation and mobile crops; those operations are deterministic derivatives, not invented new client imagery.

## Rights record and stock shortlist

No stock asset was downloaded, purchased or represented as licensed for this specific campaign. The following are **fallback candidates**, not selected assets. Their source-page metadata was checked; final visual fit, current licence and identifiable-person/brand restrictions still need review.

| Candidate | Creator / reported source size | Possible use | Status |
| --- | --- | --- | --- |
| [Side-view curly-haired portrait](https://www.pexels.com/photo/calm-female-with-curly-hair-against-beige-background-6774277/) | Michelle Leman; search metadata reports 3840×5760 | Contained editorial portrait; its portrait proportions do not establish wide hero text space | Candidate only; no acquisition |
| [Nail-art macro](https://www.pexels.com/photo/close-up-shot-of-a-person-s-finger-nails-7118662/) | REAFON GATES; source page reports 3456×5184 | Nail inspiration, with no salon-result implication | Candidate only; no acquisition |

Pexels' current licence permits website/marketing use and modifications, does not require attribution, and forbids implied endorsement by depicted people or brands. Record per-asset checks rather than assuming the general licence resolves every context. [Pexels licence](https://www.pexels.com/license/).

The generated demo assets use the built-in image-generation tool. Rights are governed by the applicable provider/account terms; there is no stock receipt or real-model release, and no exclusivity/copyright guarantee is asserted here. Publication approval remains separate from demo use.

## Client-photo replacement workflow

Use stable slot IDs GH-01…GH-08 and retain `source_type`, `is_actual_client_work`, `rights.status` and `publish_status` in the manifest. Replacing a file must not silently inherit a generated asset's status or alt text.

1. Receive original files and the relevant usage permission; identify photographer and subjects.
2. Confirm location/service claims and remove personal information from mirrors, booking screens and visible paperwork. Retain a private original.
3. Select crops, update literal alt text and attribution, and record approval evidence outside public assets.
4. Produce responsive derivatives; check faces, hands, hair, tools, text clearance and colour at delivered sizes.
5. Update the manifest to approved client photography. Only then allow a result into “Our work” or an interior under “Inside GlamHub.”

## Review gates

Check images at full size and mobile crop size: intact hair silhouette where intended, no melted strands/tools, credible hands and nail count, no extra facial features, no unreal skin plasticity, no accidental trademarks, no pasted text, no suspicious mirrored anatomy. Intentional macro crops may exclude anatomy, but must not conceal obvious defects. Avoid new “result” claims in alt text.

Keep generated bridal imagery outside the live service catalogue until bridal services are confirmed. The interior remains blocked on a real photo, but this does not block the demo: the address/hours/booking content can render without it.
