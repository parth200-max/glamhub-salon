# GlamHub Salon — project plan

Kind: place / unisex salon. Scope of this pass: research, dependency/skill inspection and planning only.

## Initial repository state

Inspected `/Users/developer/salon` on 24 December 2026 IST. The directory was empty, including hidden entries other than `.` and `..`.

- No Git repository; `git status` reported that it was not a Git repository.
- No `AGENTS.md` in the workspace or checked ancestor paths (`/Users/AGENTS.md`, `/Users/developer/AGENTS.md`). No root `/AGENTS.md` was found in the final check.
- No application source, routes, assets, README, package manifest, lockfile, build configuration, tests or installed app dependencies.
- No established framework, visual system or existing work to overwrite. No application scaffold or Git repository was created.
- Available host tooling: Node `v26.13.0`, npm `11.20.0`, Python 3, `playwright-cli`. Bun was initially absent from PATH.

## Deliverables

- [Client research](client-research.md): source-supported facts, categories, conflicts and client questions.
- [Reference analysis](reference-analysis.md): inspected static artwork, typography, composition, mobile treatment and motion limitations.
- [Design direction](design-direction.md): proposed visual/interaction system, price policy and booking behavior.
- This plan: environment, skills, setup and phased implementation/acceptance criteria.

No page, component, production booking integration or application test suite has been implemented.

## Skills inventory and applicability

Installed host skills were found at `/Users/parth/.agents/skills/<name>/SKILL.md`. Instructions were inspected before applying relevant planning guidance. Available does not mean their build workflow was executed.

| Requested skill | Availability | Use in this pass / later stage |
| --- | --- | --- |
| frontend-design | Installed | Content truth, coherent visual direction; reference/brief take priority over preset anchors |
| design-taste-frontend | Installed | Place/business orientation, real photography and clear primary action; no starter, random deal or build gate run |
| ui-ux-pro-max | Installed | Local design-system searches run; checked recommendations against the brief |
| anti-ui-slop | Installed | Read new-work playbook; product-specific hierarchy, familiar controls, complete state planning |
| impeccable | Installed | Context command run; confirmed no product/design context. Planning modes and scope guidance used |
| image-to-code | Installed | Reference-analysis considerations inspected; generation/implementation workflow deferred |
| gsap-core | Installed | Future scoped timeline/cleanup planning; no GSAP runtime installed |
| gsap-scrolltrigger | Installed | Future plugin/refresh/cleanup guidance; scroll pinning not proposed |
| gsap-performance | Installed | Transform/opacity, measured promotion and limited simultaneous work |
| animation-performance | Installed | Frame-cost and real-device verification requirements |
| web-design-guidelines | Installed | Bundled guideline file read for future acceptance criteria; no UI audit claimed |
| playwright-cli | Skill and command installed | Instructions inspected; authenticated browser research used the browser tool. App testing deferred |
| react-best-practices | Not found | Absent from catalog and checked host skill roots; no substitute silently installed |
| reanimate | Initially absent; installed locally | Repository and skill/setup instructions reviewed; see setup record below |

Skill scope resolution: the user requested four research/planning documents and explicit uncertainty reporting. Full-site creation, generated comps, product interviews, persistent design contracts and finish-review agents from broader skill workflows are deferred to implementation. Proposed choices here are not presented as user-approved. No global skill/runtime installation was performed.

The UI/UX search for `premium salon booking mobile` returned Liquid Glass/Apple-oriented guidance, which did not fit this site. One narrower retry (`hair salon editorial`) returned generic minimal/Swiss guidance. Neither visual preset was persisted. Only relevant usability guidance was retained; the inspected Silke reference supplies the visual evidence.

## Reanimate setup record

Repository: [NiazMorshed2007/reanimate](https://github.com/NiazMorshed2007/reanimate). This is a development skill, not a website runtime dependency.

- Inspected the public repository description and requirements before installation.
- Installed with the requested project-local command, with npm cache redirected to temporary storage:

  `npx --cache /private/tmp/glamhub-npm-cache skills add NiazMorshed2007/reanimate --skill reanimate -a codex -y`

- Skill location: `.agents/skills/reanimate/`.
- `skills-lock.json` records commit `3f7a55a2986a84ca2173e86ee9127eefe31d046d` and content hash.
- Read the installed `SKILL.md`, `scripts/setup.sh` and `scripts/package.json`.
- Setup requires Bun, Playwright Chromium and static ffmpeg; script dependencies include Playwright `1.64.1`, ffmpeg-static `^5.2.0`, pixelmatch `^8.0.0` and pngjs `^7.0.0`.
- The installer reported an automated Socket alert and a medium Snyk assessment. These were not treated as a manual security audit; the setup script was read before execution.
- First setup attempt stopped with `bun is required`. Installed Bun locally in `.tools/reanimate-runtime/`; verified version `1.5.0`. No global Bun or shell-profile changes.
- Setup completed successfully. A second run verified the installed tools and printed `chromium ok`, `ffmpeg version 6.0` and `ready: /Users/developer/salon/.agents/skills/reanimate/scripts`, exiting with code 0. Browser/cache locations are explicitly project-local.

Re-run setup from the project root with:

```sh
PATH="/Users/developer/salon/.tools/reanimate-runtime/node_modules/.bin:$PATH" \
BUN_INSTALL_CACHE_DIR=/Users/developer/salon/.tools/bun-cache \
PLAYWRIGHT_BROWSERS_PATH=/Users/developer/salon/.tools/playwright-browsers \
bash .agents/skills/reanimate/scripts/setup.sh
```

Use the same PATH and browser-path variables when running future reanimate scripts. No reference capture or animation comparison is warranted for the current static JPEG. Capturing Behance's own interface motion would not measure the Silke design.

## Future implementation phases

### 1. Resolve content and booking inputs

Reconcile the complete client menu against the research table. Assign stable service IDs and approval status. Confirm contact, hours, address, media rights, demo/live booking boundary and brand assets. Completion evidence: every approved menu item maps to a category and booking action; no unsupported service or price is public.

### 2. Select the application setup

No stack has been selected or installed. A static-first site is sufficient for the marketing content; React with TypeScript is an option if the approved catalogue and multi-step booking flow benefit from shared state. Confirm hosting and booking-provider requirements before selecting a framework. Preserve this documentation and local tooling when scaffolding later. Use one package manager and commit its lockfile.

### 3. Approve the responsive composition

Prepare readable mobile and desktop comps using approved media. Establish hero, catalogue, visit and booking layouts; validate type scale, control contrast and real content lengths. Do not present another salon's imagery as GlamHub's work. Resolve missing assets with clearly disclosed stand-ins only when appropriate.

### 4. Implement catalogue and demo booking

Build semantic layout and data-driven catalogue first. Add category navigation, service selection and booking review. Implement the explicit demo result without a real request. Add optional motion last. Keep all prices out of public data and media; omit unverified details rather than inventing them.

### 5. Validate the demo

| Area | Acceptance evidence |
| --- | --- |
| Catalogue | Every approved item/variant accounted for; correct category; selection persists into booking |
| Hidden prices | Inspect rendered text, accessibility tree, public data/network responses, metadata and assets for monetary values; no CSS-only concealment |
| Booking | Keyboard/touch happy path; missing fields; invalid phone/date; edit/back; empty service; repeated submit; no real data transmitted in demo mode |
| Truthfulness | Demo status visible before entry and at result; no live availability or confirmation claim without a provider |
| Responsive | 320, 390, 768, 1024 and 1440px; landscape; 200% zoom; long service names; no clipped controls or covered focus |
| Accessibility | Labels, headings, focus order, keyboard, errors/status announcements, contrast and reduced motion |
| Assets | Correct crops and dimensions, no broken images, approved provenance, appropriate alt text |
| Motion/performance | Representative phone check; no scroll hijacking; content usable without motion; measure stated performance targets |
| Engineering | Build/type/lint checks appropriate to selected stack; meaningful tests for catalogue-to-booking state and validation |

### 6. Optional live integration, separately authorized

Connect the confirmed WhatsApp destination or scheduling provider only after the demo/live boundary is agreed. Live booking needs accurate availability, duplicate protection, failure recovery, appropriate data handling and a clear distinction between request and confirmed reservation. No publication, payments, messages or live bookings are part of this research pass.

## Open decisions and implementation blockers

The full catalogue and real booking behavior depend on client input. Media licensing, final identity, normalized address and holiday hours need confirmation. Silke supplies static design evidence but no measurable animation. `react-best-practices` remains unavailable; React itself is not yet a requirement.

## Validation of this pass

All four Markdown documents exist; local document links resolve and code fences are balanced. Confirmed that no root application package manifest or `src` directory was created. Added `.gitignore` for local runtime/browser/cache files, reanimate dependencies and future capture output. Retained `skills-lock.json` and installed skill sources. Reanimate setup passed its Chromium launch and ffmpeg checks. No application build, UI tests, motion comparison or performance audit was claimed because no website was implemented.
