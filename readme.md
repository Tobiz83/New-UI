# CreatorOps Design System

CreatorOps is an operations platform for TikTok creator networks/agencies — the creator-facing portal plus the internal tooling an agency uses to manage its roster, quests, campaigns and payouts. This system covers the **web app / dashboard** surface.

**Sources:** the GitHub repo `Tobiz83/New-UI` (branch `main`) is associated with the project but has no commits yet (empty tree). Real inputs so far: the brand lockup upload (`assets/logo-lockup.png`, trimmed to `assets/logo-mark.png`), screenshots of the live creator portal, and the user's own reference redesign (`Creator Portal.dc.html` in a sibling project), which set the visual direction this system now encodes.

## Brand mark

`assets/logo-lockup.png` is the provided lockup (interlocking navy/orange rings + wordmark); `assets/logo-lockup-trimmed.png` and `assets/logo-mark.png` are whitespace-trimmed derivatives. The asset has a **white background** — on the navy app bar it must sit inside a white chip. Ask for a transparent PNG/SVG and a reversed (light-on-dark) version. Never redraw the mark.

## Content fundamentals

- **Voice:** direct, motivating, plain. This is ops software for people juggling live schedules and payouts — copy reads like a teammate giving a status, not a hype reel.
- **Casing:** sentence case in headings and buttons; uppercase reserved for tiny metadata labels (`--text-label`) and the condensed CTA treatment (`.btn-cta`).
- **Address:** "you/your" for the creator or agency user. Creators are named people, never "units".
- **Numbers lead:** "8 more days to unlock your first bonus" — not "Great progress, keep going!". No exclamation-point padding, no duplicated encouragement lines.
- **Emoji:** none. The energy comes from color and type, not glyphs. (The current production portal leans on 👋🌟✨ — that's a defect this system corrects.)
- **Empty/zero states:** one line, one next action. Locked-badge placeholders instead of a bare "0 of 0".

## Visual foundations

- **Ground:** light. The page is `#EEF1F6` (`--surface-page`), content sits on white cards (`--surface-card`) with a soft navy-tinted shadow; nested detail blocks drop to `--surface-sunken` (`#F8FAFC`) with a 1px border. The only dark surface is the sticky app bar (`--color-navy-900`).
- **Color:** navy is structure (app bar, headings, primary buttons, progress fill, informational icon tiles), orange is energy (the single primary CTA per surface, attention/warning states, progress-gap callouts, avatar gradient). Green appears only for success/verified states, red only for destructive/required. Nothing else. Keep the two brand hues out of each other's jobs — a blue CTA next to an orange CTA reads as two primaries.
- **Type:** Barlow Condensed (700) for headings, stat values and CTA labels — the condensed cut is what makes numbers feel athletic at small sizes; Barlow (400/500/600) for all body, labels and form text.
- **Icon tiles:** the system's signature motif — a 38px (30px compact) rounded square tinted from a role's 50 step, holding a 2px-stroke icon in that role's 500. Every card header and stat gets one; it's how sections read as scannable without heavy rules.
- **Spacing:** 4px scale. Cards pad 20–24px, page gutters 24–28px, card-to-card gap 16–20px. Dense but not tight.
- **Radius:** 7px inputs, 9px buttons/icon tiles, 12px cards, 16px dialogs and the welcome card, full pills for tags and progress tracks.
- **Shadows:** one soft ambient step by default (`--shadow-sm`, `0 1px 3px rgba(9,25,46,.08)`). Nothing stacks; elevation is shadow + white, never a border on cards.
- **Gradients:** two sanctioned uses only — the orange challenge banner (`120deg, #C2410C → #F97316`) and the avatar/progress fills. No gradient backgrounds anywhere else.
- **Motion:** 120–220ms, `--ease-out`. Buttons press down 1px; disclosure chevrons rotate 180°. No bounce.
- **Micro-labels:** uppercase 11px labels use `--text-label-muted` (neutral 500, #6B7280) on **white surfaces** (4.83:1); on the `#EEF1F6` page ground they step to `--text-label-on-page` (neutral 600, #4B5563 = 7.0:1) — neutral 500 only reaches 4.27:1 there. The 400 step clears 2.5:1 at that size and is reserved for decorative or disabled elements.
- **Accent on dark:** on the navy app bar or sidebar, orange steps down to `--color-orange-400` (#FB923C) — the 600 base only clears 3.3:1 there. The 600 base is for orange-on-white only.
- **Hover/press:** fills darken one ramp step, ghost/secondary surfaces tint to `--surface-sunken`. Focus is always the 2px orange ring, offset 2px.
- **Imagery:** none in the chrome. Creator avatars are initials on the orange gradient until real photos exist; if photos are added, circular and unfiltered.

## Iconography

No product icon set was provided. This system uses **Lucide-style 24px-grid stroke icons** (2px stroke, round caps/joins, `currentColor`) drawn inline — this matches the reference redesign. This is a **flagged substitution**: point us at the real set (or confirm Lucide) and it becomes canonical. Icons render 14–20px inline, 18px inside a 38px icon tile.

## Index

- `styles.css` — root stylesheet (imports everything below)
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `base.css` (the component class layer)
- `assets/` — `logo-lockup.png`, `logo-lockup-trimmed.png`, `logo-mark.png`, `ds-preview-bundle.js` (runtime for the preview cards)
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand)
- `components/` — React primitives: `buttons/`, `forms/`, `feedback/`, `surfaces/`, `navigation/`, `data/`, `overlays/`
- `ui_kits/dashboard/` — agency-side dashboard: Overview, Creators, Content calendar, Payouts
- `SKILL.md` — portable skill file for Claude Code

## Intentional additions

- **StatCard** and the `.icon-tile` / `.panel` utilities — the portal is metric- and card-dense; these three carry most of the layout.
- **Sidebar / Topbar / `.appbar`** — the app chrome is specific enough (navy bar, brand chip, creator switcher) to name rather than reassemble per screen.

## Caveats & ask

- Repo `Tobiz83/New-UI` is empty — nothing to sync yet.
- Logo needs a transparent and a reversed export; the current white-background PNG forces a white chip on the navy bar.
- Icons are a Lucide-style substitution, not a confirmed product set.
- All dashboard content (names, campaigns, amounts) is placeholder for layout only.
- **The next highest-value input is the creator-side portal screens in code** — the redesign so far is built from screenshots plus your reference file; the real markup would let the UI kit match production exactly.
