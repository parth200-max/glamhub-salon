# GlamHub — motion plan

Status: planning only. Reviewed 24 December 2026 IST. No website or animation has been implemented.

## Evidence and method

The [Silke Behance project](https://www.behance.net/gallery/256552839/Silke-Premium-Hair-Salon-Website) was rechecked through Chrome and its Playwright inspection API. The project still exposes one loaded **1401 × 18132 JPEG**, zero video elements and zero iframes. Its cover, typography board and desktop/mobile compositions were visually studied in the prior pass; the cover and media inventory were reconfirmed here. See [reference-analysis.md](reference-analysis.md).

The [creator's portfolio](https://webgeniuslab.net/portfolio/) search for “Silke” settled to **0 results / Themes Not Found**. A focused web search did not establish a live implementation belonging to this project. Other parties' similarly named portfolio pages are not reliable substitutes. This is a bounded discovery result, not proof that a live site cannot exist.

**Observed motion: none verifiable for Silke.** A still image has no temporal sequence. The photographed buttons, menu icon, play symbol and carousel indicators do not expose interactive behavior. Behance's own scrolling, overlays and controls are not Silke animations.

Reanimate is installed locally. Its skill, capture and analysis instructions were reviewed; `capture.ts --help` runs, and local ffmpeg reports version 6.0. Reanimate's evidence-first method is used here, but no clone, timing fit or frame comparison is claimed. There is no source video to extract into a temporal filmstrip. Repeating a JPEG in ffmpeg would manufacture frames without adding motion evidence, so it was not done.

### Inspection log and capture limits

| UTC timestamp | Observation | Scroll / viewport |
| --- | --- | --- |
| 2026-12-23 23:37:38.983 | Loaded JPEG inventory; no video/iframe | Media metadata, not a motion sample |
| 2026-12-23 23:37:56.158 | Cover screenshot after requesting 1440×900 | Actual `innerWidth × innerHeight` remained **1470×835**, scroll `(0,0)` |
| 2026-12-23 23:38:02.868 | Cover screenshot after requesting 390×844 | Actual dimensions remained **1470×835**, scroll `(0,0)` |

The browser viewport override did not take effect on the existing tab; it was reset. These screenshots are **not** valid 1440×900 or 390×844 captures. The supplied live-site capture branch does not apply because no live Silke site was established. No timed one-screen scroll run, hover recording or mobile motion measurement is claimed. Mobile design observations come from mobile mockups embedded in the presentation, not from a responsive Silke implementation.

## Reference observations versus proposal

| Observed static evidence | Motion that remains unknown |
| --- | --- |
| Large portrait and pale oversized lettering | Entrance order, text splitting, image zoom or parallax |
| Outline appointment control and circular arrows | Hover response, press response, duration and easing |
| Photographic service cards and ruled rows | Reveal timing, accordion operation and category transitions |
| Mobile portrait above copy and CTA | Menu opening, breakpoint transitions and sticky CTA behavior |
| Full-width salon photography in one concept | Pinning, scrub range, background movement or video playback |
| Service rail and pagination marks in artwork | Swipe, autoplay, snapping or selected-state animation |

All numbered entries below are **proposed GlamHub behavior**. No duration or easing was measurable from the reference. Proposed values are implementation starting points, to be tested rather than reported as extracted facts.

## Numbered motion entries

### 1. Header — stable navigation

- **Section:** Global navigation.
- **Object:** Logo, Services / Our work / Visit links, booking CTA and header surface.
- **Trigger:** Initial render; ordinary scroll past the hero.
- **Start and end state:** Links are visible and usable from first render. Sticky header retains a constant height; its solid surface remains legible over photography. No hiding/reappearing on scroll direction, shrinking logo or sliding navigation.
- **Duration and easing:** Proposed 0ms for position/layout; no easing. Optional surface opacity transition 150ms linear, only if needed for contrast.
- **Purpose:** Keep catalogue, location and appointment access predictable.
- **Mobile adaptation:** Brand, labelled Menu control and direct booking action; no oversized desktop navigation squeezed into the row. Use anchor offsets matching the header height.
- **Reduced-motion behaviour:** Identical stable layout; surface changes instantly.

### 2. Hero — short copy entrance

- **Section:** Hero, with original copy: “Hair, beauty & nails in GTB Nagar.”
- **Object:** Headline and supporting sentence as two whole text blocks. Image, navigation and CTA are excluded from the reveal.
- **Trigger:** Once after initial layout is ready, only if the hero is still in view. Do not wait for every page image or a fixed artificial loading screen.
- **Start and end state:** Enhanced state `opacity: 0; translateY: 12px` → `opacity: 1; translateY: 0`. Default HTML/CSS is fully visible; initialize a hidden start only when the animation can run immediately. No character splitting or mask over text.
- **Duration and easing:** Proposed 500ms `power2.out`; supporting block starts 60ms after headline; total 560ms. Reference measurement: unavailable.
- **Purpose:** Establish reading order without delaying the primary action.
- **Mobile adaptation:** 6px travel, 350ms, both blocks together; body copy remains large and short. Skip entirely on a restored/deep-linked page or if the visitor has already scrolled away.
- **Reduced-motion behaviour:** Both blocks visible immediately; no movement, fade or stagger.

### 3. Hero and salon feature — full-bleed imagery stays still

- **Section:** Hero and optional “Inside GlamHub” photographic band.
- **Object:** Approved GlamHub salon/result image, with its own crop at each breakpoint.
- **Trigger:** Normal image loading and scrolling.
- **Start and end state:** Reserved image area → decoded photograph at scale 1; no intentional opacity animation or zoom. The frame moves with normal document flow. Hero text sits on a solid adjoining surface unless the actual image supports tested overlay contrast.
- **Duration and easing:** Proposed 0ms; no easing. Network decode time is not an animation duration.
- **Purpose:** Let real hair texture and the salon setting carry the visual impact; avoid delaying the largest image or introducing camera-like movement.
- **Mobile adaptation:** Full viewport width where useful, roughly 4:5 for a result portrait or 4:3 for an interior. Text sits outside the crop. Never force viewport height if it pushes booking beyond a long opening screen.
- **Reduced-motion behaviour:** Same static composition. No parallax or pinned image.

### 4. Catalogue — category navigation and selection

- **Section:** Services.
- **Object:** Category links, service rows and selected-service feedback.
- **Trigger:** Click/tap/keyboard activation of a category or “Choose service.”
- **Start and end state:** All categories are available in normal document order. Category links navigate directly to their headings; selected service changes from unselected to a visible labelled state and is passed to booking. No animated filtering, disappearing rows or staggered controls.
- **Duration and easing:** Proposed instant navigation/selection, 0ms. A selected background may fade in over 120ms linear, but the selection label and semantics update immediately.
- **Purpose:** Keep a potentially long catalogue quick to scan and make the chosen service unambiguous.
- **Mobile adaptation:** Wrapping category links and single-column rows; avoid sideways scroll as the only way to discover a category. No sticky category strip competing with the header.
- **Reduced-motion behaviour:** Immediate selection state and anchor navigation.

### 5. Catalogue — optional service details

- **Section:** Service row details, only where approved descriptions require expansion.
- **Object:** Detail region and disclosure icon.
- **Trigger:** Accessible disclosure button activation.
- **Start and end state:** Collapsed region → fully expanded text; icon rotates 0° → 90° while `aria-expanded` updates. Layout change is immediate, not a tween of height. Closing reverses state; focus remains on the trigger.
- **Duration and easing:** Proposed icon-only 160ms `ease-out`; content 0ms. No invented reference accordion behavior.
- **Purpose:** Offer detail without making every row visually dense.
- **Mobile adaptation:** Full-row hit target at least 44px tall; exact same keyboard and tap behavior. Keep the booking action separate from disclosure.
- **Reduced-motion behaviour:** Icon and content change immediately.

### 6. Our work — limited photographic reveal

- **Section:** Approved GlamHub work gallery.
- **Object:** At most two decorative image wrappers per visible row; meaningful captions and controls remain visible.
- **Trigger:** Once when an image reaches approximately 85% of the viewport height, after decoding. If already visible when initialized, show it immediately.
- **Start and end state:** `opacity: 0; translateY: 10px` → `opacity: 1; translateY: 0`; frame dimensions are fixed. Reveal once, never reverse on scrolling upward.
- **Duration and easing:** Proposed 400ms `power2.out`; maximum sibling delay 50ms. Do not stagger the entire gallery.
- **Purpose:** Give a brief transition from service information to actual salon results.
- **Mobile adaptation:** Opacity-only 250ms per image; no alternating lateral entrances. A single-column gallery remains readable without swipe.
- **Reduced-motion behaviour:** Images visible immediately. No ScrollTriggers created for this entry.

### 7. Linked images and buttons — quiet interaction feedback

- **Section:** Global CTAs and any genuinely linked gallery image.
- **Object:** Button surface, link underline and the image inside a fixed frame.
- **Trigger:** Fine-pointer hover, keyboard focus and press; pointer leave reverses hover.
- **Start and end state:** Button surface gains contrast; underline `scaleX: 0 → 1`; linked image may scale `1 → 1.02` within its crop. Optional button press `1 → 0.98 → 1`; no magnetic attraction or cursor follower. Noninteractive photographs do not move on hover.
- **Duration and easing:** Proposed underline 160ms `ease-out`, image 220ms `ease-out`, press 90ms out / 120ms return. Rapid changes interrupt the current transition rather than queueing another.
- **Purpose:** Confirm affordances without relocating targets.
- **Mobile adaptation:** No hover-dependent information or zoom. Immediate pressed contrast; no layout change.
- **Reduced-motion behaviour:** Static underline/focus ring and immediate colour response; no scaling. Focus indicator always appears immediately.

### 8. Mobile menu — short, interruptible opening

- **Section:** Mobile navigation.
- **Object:** Menu panel and backdrop.
- **Trigger:** Labelled Menu button; close button, Escape or chosen navigation link.
- **Start and end state:** Closed/inert panel → open panel with `translateY: -8px → 0`, opacity `0 → 1`; backdrop opacity `0 → 1` over a preselected dim surface. No fullscreen sweeping reveal. Closing reverses visual state and restores focus to the trigger when appropriate.
- **Duration and easing:** Proposed open 180ms `power2.out`, close 120ms `power1.in`; transitions are reversible mid-flight.
- **Purpose:** Expose navigation quickly without interrupting the browsing context.
- **Mobile adaptation:** Use a compact dialog/panel with vertical links; trap focus only while modal, mark background inert, and maintain usable scrolling on short landscape screens. Desktop does not use this panel.
- **Reduced-motion behaviour:** Open/close immediately with identical focus, inertness and Escape behavior. Never leave a transparent active backdrop.

### 9. Mobile booking access — conditional bar

- **Section:** Global mobile appointment access.
- **Object:** Bottom booking action, safe-area padding and selected-service summary when useful.
- **Trigger:** Hero booking CTA leaves view; hide when the booking section itself is visible or an input keyboard/menu occupies the screen.
- **Start and end state:** Hidden/inert → visible, `translateY: 8px → 0`, opacity `0 → 1`. Reserve bottom clearance from the start. Do not remove a focused bar during a scroll; retain it until focus leaves.
- **Duration and easing:** Proposed 160ms `power2.out`, exit 100ms linear. Threshold changes must not cause flicker.
- **Purpose:** Keep booking within reach without pinning the visitor in a marketing scene.
- **Mobile adaptation:** At most one bottom action; safe-area inset; ensure it cannot cover service controls, error text or the browser keyboard. Desktop keeps booking in the header.
- **Reduced-motion behaviour:** Instant state change with the same focus safeguards and space reservation.

### 10. Booking — step progression

- **Section:** Demo appointment flow.
- **Object:** Current step, progress label and persistent service summary.
- **Trigger:** Valid Next / Back activation, not merely scrolling into the form.
- **Start and end state:** Current fields → next fields; selected service and entered values persist. Remove inactive fields from the focus order. Focus the new step heading immediately; focus itself must not wait for animation.
- **Duration and easing:** Proposed optional 160ms linear fade on non-focused supporting content only. Heading, inputs, progress semantics and primary button update immediately. No horizontal slide or animated container height.
- **Purpose:** Explain state progression while preserving typing and navigation speed.
- **Mobile adaptation:** Single-column form in document flow; no fixed-height wizard. Let the keyboard resize the usable area; preserve scroll context as far as focus permits.
- **Reduced-motion behaviour:** Entire state change is immediate. No loss of validation or focus announcements.

### 11. Booking — validation and demo completion

- **Section:** Appointment errors and result.
- **Object:** Inline error, error summary, submission state and completion message.
- **Trigger:** Validation failure, retry or final demo submission.
- **Start and end state:** Field without error → specific inline explanation and linked error summary; focus first invalid field. Valid demo review → “Demo complete. No appointment has been sent or reserved.” No confetti, shaking input or artificial wait.
- **Duration and easing:** Proposed 0ms for all essential state changes; no easing. If a future live integration is approved, its pending state lasts for the real operation, not a fabricated timeline.
- **Purpose:** Make the outcome truthful and correctable.
- **Mobile adaptation:** Errors wrap naturally; preserve inputs and expose all corrective controls above reserved bottom space.
- **Reduced-motion behaviour:** Same immediate messages. Any future pending animation is replaced with a static status; announce completion once, not repeatedly.

### 12. Visit and footer — deliberate stillness

- **Section:** Location, opening hours, directions and contact.
- **Object:** Address, hours, directions link and any exterior photo.
- **Trigger:** Normal scrolling or direct Visit anchor.
- **Start and end state:** Fully visible content in ordinary flow. No image fly-in, count-up, animated map or delayed footer links.
- **Duration and easing:** Proposed 0ms; no easing.
- **Purpose:** Make practical information available to visitors who bypass the visual story.
- **Mobile adaptation:** Stack address/hours and large links; show a static location preview only if useful, with a direct directions link.
- **Reduced-motion behaviour:** Identical.

## Pinning decision

**No pinned scroll scenes in the initial plan.** No verified sequence currently benefits from holding the viewport. A full-bleed photograph provides scale without scroll trapping. Header stickiness and the mobile action bar are navigation aids, not storytelling pins.

Reconsider only if the client supplies an actual multi-stage process whose explanation improves when the same image stays in view. Any later proposal must name that content, provide normal-flow mobile/reduced-motion alternatives, preserve direct anchors, and pass keyboard/zoom tests. Do not add an empty “cinematic” pin as a placeholder.

## Implementation and performance guardrails

- CSS transitions for entry 7 and simple state feedback; GSAP only where coordinated entrance/reveal behavior earns its dependency. Do not add another motion library.
- Use `gsap.matchMedia()` for responsive/reduced-motion branches and scoped context cleanup. Register ScrollTrigger once if entry 6 uses it. Prefer one-shot triggers, not scrub; no `pin` or `snap` in the baseline.
- Use transform/opacity for moving elements. Small colour changes are allowed for feedback, but they may repaint. No animated blur, large shadows, background-position parallax, blanket `will-change`, `transition: all`, or per-frame React state.
- Keep essential content visible by default. Cancelling a reveal, navigating, changing media preferences or encountering initialization failure must leave a complete readable state. Focused controls never wait for a reveal.
- Reserve media dimensions; decode offscreen images before their reveal; do not gate the hero's largest image behind animation. Refresh trigger geometry only after actual layout changes. Revert only this page's animations on teardown.
- Do not split semantic text into dozens of animated spans. Do not duplicate accessible content to create marquees. No autoplay video or audio is planned.
- Measure on a representative phone; transform/opacity choices do not prove 60fps. Check long tasks, paint cost, layer memory, LCP and layout shifts. Desktop CPU throttling does not simulate a weak mobile GPU.

## Validation when an implementation or live reference exists

For GlamHub, validate the proposed entries against this document—not against imaginary Silke frames. For any later verified live Silke URL, use the following separate evidence run:

1. Launch Playwright Chromium at actual **1440×900**, DPR 1; assert `innerWidth/innerHeight` before accepting a capture. Wait for fonts, target-image decoding and stable target bounds; use a bounded loading timeout and record any incomplete assets. Do not treat perpetual analytics requests as a reason to wait forever.
2. Record a settled-state run: scroll about 900 CSS pixels at a time (last step clamped), pausing to observe each transition. Log ISO timestamp, milliseconds since recording start, actual scrollX/Y, viewport, action, target selector and screenshot/frame reference. Scroll back up once. Record hover enter/hold/leave separately for real links/cards/buttons, and distinguish site animation from scrolling by the operator.
3. Capture any initial entrance in a separate cold-load run; waiting until settled would miss it. Keep trigger-relative time separate from network-loading time.
4. Repeat at actual **390×844**, touch/coarse-pointer emulation; approximately 844px steps. Test menu, catalogue and booking access without hover. Repeat with reduced motion.
5. Use reanimate at 25fps for target-specific capture/track data and ffmpeg frame extraction. Inspect every frame around motion boundaries and every filmstrip sheet. Timing resolution is at best 40ms per frame at 25fps; dropped frames or compression reduce confidence. Read declared CSS/WAAPI timing when accessible; do not infer a precise easing from two screenshots.
6. Keep capture metadata, `track.json`, frame indices, filmstrips and failure notes. No Silke motion-faithfulness verdict is possible until a verified temporal source exists.

For GlamHub QA, also test rapid repeated input, interrupted transitions, reduced-motion changes during use, back navigation, late fonts/images, keyboard-only use, 200% zoom and disabled JavaScript. Catalogue and booking must work even if every decorative entry is removed.
