# GlamHub — asset manifest

Seven generated editorial illustrations are available for the demo. They are not actual GlamHub clients, results or salon photographs. The real interior slot remains pending.

Machine-readable source of truth: [assets/manifest.json](../assets/manifest.json). Exact prompts and generator output paths: [generation.json](../assets/editorial/provenance/generation.json). Art direction, rights policy and shot briefs: [asset-strategy.md](asset-strategy.md).

| ID / placement | Source and rights | Original dimensions | Alt text | Delivery |
| --- | --- | --- | --- | --- |
| GH-01 — Hero — illustrative editorial only | Custom generated via built-in imagegen; user-authorized demo use, provider/account terms apply. No real model/client release; production approval pending. [Master](../assets/editorial/masters/gh-01-hero-generated-v1.png) | 1536×1024 | Illustrative portrait of a woman with dark wavy hair against a warm sand backdrop. | [Desktop](../assets/editorial/web/gh-01-hero-illustrative-desktop-1536.webp) 1536×1024, 85.4 KiB; [mobile](../assets/editorial/web/gh-01-hero-illustrative-mobile-780.webp) 780×975, 80.6 KiB |
| GH-02 — Haircut service introduction — illustration | Custom generated via built-in imagegen; user-authorized demo use, provider/account terms apply. No real model/client release; production approval pending. [Master](../assets/editorial/masters/gh-02-haircut-generated-v1.png) | 1536×1024 | Illustrative close-up of a comb shaping dark wavy hair beside a man’s temple. | [Desktop](../assets/editorial/web/gh-02-haircut-illustrative-desktop-1200.webp) 1200×800, 93.3 KiB; [mobile](../assets/editorial/web/gh-02-haircut-illustrative-mobile-780.webp) 780×975, 98.2 KiB |
| GH-03 — Colour inspiration — not salon results | Custom generated via built-in imagegen; user-authorized demo use, provider/account terms apply. No real model/client release; production approval pending. [Master](../assets/editorial/masters/gh-03-colour-generated-v1.png) | 1122×1402 | Illustrative rear three-quarter view of dark waves with caramel colour accents. | [Desktop](../assets/editorial/web/gh-03-colour-illustrative-desktop-1122.webp) 1122×1402, 140.6 KiB; [mobile](../assets/editorial/web/gh-03-colour-illustrative-mobile-780.webp) 780×976, 94.9 KiB |
| GH-04 — Hair treatment material study — illustration | Custom generated via built-in imagegen; user-authorized demo use, provider/account terms apply. No real model/client release; production approval pending. [Master](../assets/editorial/masters/gh-04-treatment-generated-v1.png) | 1536×1024 | Illustrative detail of damp hair and conditioning cream on a textured towel. | [Desktop](../assets/editorial/web/gh-04-treatment-illustrative-desktop-1200.webp) 1200×800, 95.2 KiB; [mobile](../assets/editorial/web/gh-04-treatment-illustrative-mobile-780.webp) 780×975, 75.1 KiB |
| GH-05 — Nail inspiration — not salon results | Custom generated via built-in imagegen; user-authorized demo use, provider/account terms apply. No real model/client release; production approval pending. [Master](../assets/editorial/masters/gh-05-nails-generated-v1.png) | 1122×1402 | Illustrative close-up of terracotta and ivory nail art on a relaxed hand. | [Desktop](../assets/editorial/web/gh-05-nails-illustrative-desktop-1122.webp) 1122×1402, 101.3 KiB; [mobile](../assets/editorial/web/gh-05-nails-illustrative-mobile-780.webp) 780×976, 58.7 KiB |
| GH-06 — Editorial concept only; bridal service confirmation required | Custom generated via built-in imagegen; user-authorized demo use, provider/account terms apply. No real model/client release; production approval pending. [Master](../assets/editorial/masters/gh-06-bridal-generated-v1.png) | 1122×1402 | Illustrative bridal portrait with softly defined eye makeup, red fabric and a gold earring. | [Desktop](../assets/editorial/web/gh-06-bridal-illustrative-desktop-1122.webp) 1122×1402, 98.5 KiB; [mobile](../assets/editorial/web/gh-06-bridal-illustrative-mobile-780.webp) 780×976, 55.6 KiB |
| GH-07 — Facial service introduction — illustration | Custom generated via built-in imagegen; user-authorized demo use, provider/account terms apply. No real model/client release; production approval pending. [Master](../assets/editorial/masters/gh-07-skincare-generated-v1.png) | 1536×1024 | Illustrative close-up of a cosmetic brush applying cream to a woman’s cheek. | [Desktop](../assets/editorial/web/gh-07-skincare-illustrative-desktop-1200.webp) 1200×800, 104.9 KiB; [mobile](../assets/editorial/web/gh-07-skincare-illustrative-mobile-780.webp) 780×975, 92.9 KiB |
| GH-08 — Real salon interior | No source acquired; client original and website permission required | Unknown; target 1920×1080 desktop / 960×720 mobile | Pending: describe actual room only after receipt | No file; text-led visit block is the fallback |

## Delivery check

- 42 WebP derivatives produced; all decode successfully and meet the recorded byte budgets. No image was upscaled.
- Hero: 1536×1024 desktop at 85.4 KiB; 780×975 mobile at 80.6 KiB.
- WebP selected because a working encoder is present. AVIF was not generated or claimed to be tested.
- All seven masters and the mobile crop sheet were visually reviewed. Haircut crop retains comb/hair contact; skincare crop retains the eye and brush contact. Nail macro contains three prominent visible nails rather than the four requested in the prompt; do not infer missing fingers from this partial view.
- Skin, hair and nail detail survive compression at the inspected sizes. Final in-page contrast and browser source selection remain implementation checks.
- Portrait sources retain their native near-4:5 aspect ratios; exact dimensions, rather than rounded aspect-ratio claims, are stored in JSON.
- The hero is tightly framed at the crown; its mobile crop keeps the face clear but removes desktop text space. Keep all mobile copy outside the image.
- Bridal stays an editorial concept until that service is confirmed. No generated image is eligible for an “Our work” results component.

## Crop inspection sheet

Reading order: GH-01 hero, GH-02 styling, GH-03 colour, GH-04 treatment; GH-05 nails, GH-06 bridal, GH-07 skincare. Empty eighth position represents the pending real interior. This is an asset QA sheet, not the website layout.

![Generated editorial mobile crop review](../assets/editorial/previews/mobile-crops.png)

## Rebuild

Run `python3 scripts/optimise-assets.py` from the project root to regenerate derivatives and the JSON manifest using the existing local ffmpeg. Recheck visual quality after changing a master, focal point or encoding setting.
