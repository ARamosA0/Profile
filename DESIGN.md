---
name: Aldo.DEV
description: Developer portfolio of a Full Stack developer; real projects with role and stack, and WhatsApp as the one action.
colors:
  bg: "#ffffff"
  surface: "#f8fafc"
  card: "#ffffff"
  ink: "#0f172a"
  muted: "#475569"
  subtle: "#64748b"
  line: "#e2e8f0"
  line-strong: "#cbd5e1"
  accent: "#2563eb"
  accent-hover: "#1d4ed8"
  accent-soft: "#eff6ff"
  on-accent: "#ffffff"
  tag: "#f1f5f9"
  tag-ink: "#334155"
  panel: "#0f172a"
  panel-ink: "#f8fafc"
  panel-muted: "#cbd5e1"
  wa: "#25d366"
  wa-hover: "#1fc05c"
  on-wa: "#052e16"
  dark-bg: "#0a0f1c"
  dark-surface: "#0d1424"
  dark-card: "#121b2e"
  dark-ink: "#e2e8f0"
  dark-muted: "#a3b0c2"
  dark-subtle: "#8e9bb0"
  dark-line: "#1e293b"
  dark-line-strong: "#334155"
  dark-accent: "#60a5fa"
  dark-accent-hover: "#93c5fd"
  dark-accent-soft: "#15233f"
  dark-tag: "#1a2438"
  dark-tag-ink: "#cbd5e1"
  dark-panel: "#121b2e"
  dark-panel-ink: "#f1f5f9"
  dark-panel-muted: "#a3b0c2"
  dark-wa-hover: "#3ddc78"
typography:
  display:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1
  caption:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1
rounded:
  sm: "8px"
  md: "10px"
  segmented: "12px"
  card: "14px"
  panel: "24px"
  pill: "999px"
spacing:
  gutter-mobile: "20px"
  gutter-tablet: "24px"
  gutter-desktop: "32px"
  card-pad: "24px"
  grid-gap: "24px"
  section-y: "80px"
  section-y-md: "112px"
  container: "1152px"
components:
  button-wa:
    backgroundColor: "{colors.wa}"
    textColor: "{colors.on-wa}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
    typography: "{typography.label}"
  button-wa-hover:
    backgroundColor: "{colors.wa-hover}"
  button-outline:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.surface}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-panel:
    backgroundColor: "{colors.panel-ink}"
    textColor: "{colors.panel}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "52px"
  button-lg:
    padding: "0 24px"
    height: "52px"
  button-sm:
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "36px"
  tag:
    backgroundColor: "{colors.tag}"
    textColor: "{colors.tag-ink}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "28px"
    typography: "{typography.caption}"
  kind-badge:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "26px"
  card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
    padding: "24px"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.panel-ink}"
    rounded: "{rounded.panel}"
    padding: "56px"
  segmented:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.segmented}"
    padding: "4px"
  segmented-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    rounded: "{rounded.sm}"
    height: "36px"
  nav-link:
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
  nav-link-active:
    textColor: "{colors.ink}"
  field-on-panel:
    textColor: "{colors.panel-ink}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
    height: "44px"
  wa-fab:
    backgroundColor: "{colors.wa}"
    textColor: "{colors.on-wa}"
    rounded: "{rounded.pill}"
    height: "56px"
---

# Design System: Aldo.DEV

## Overview

**Creative North Star: "The Well-Made Standard"**

This is the conventional developer portfolio, chosen on purpose and executed at full craft. Nothing in the frame competes with the work: a white ground, slate ink, one blue accent for identity, and real project screenshots doing the talking inside soft, rounded cards. The visitor should recognize the genre instantly and then notice that every detail is tighter than usual.

Density is calm and generous. Sections breathe on a fixed vertical rhythm, alternating white and a faint slate band, and the content never leaves a single centered column of about 1152px. One family, Hanken Grotesk, carries every role, with weight and tight negative tracking making the hierarchy rather than a second typeface.

The system has exactly two voices of color beyond neutrals: blue says "this is Aldo" (name, links, active nav, focus, project-type badges) and WhatsApp green says "write to me." Dark mode is a deep navy slate, not black, with lifted cards outlined by a hairline instead of shadow.

**Key Characteristics:**
- White and slate-50 bands in light; deep navy layers in dark.
- One identity accent (blue) plus one action color (WhatsApp green), never mixed.
- Hanken Grotesk throughout, bold and tightly tracked at display sizes.
- 14px rounded cards with a single soft drop shadow; pill tags; 10px buttons.
- Screenshots in browser-like frames are the only imagery.
- Motion is short, eased out, and fully reduced under prefers-reduced-motion.

## Colors

Slate neutrals, a single blue identity accent, and WhatsApp green reserved for one job.

### Primary
- **Identity Blue** (accent; dark: dark-accent): the name "Aldo" in the hero and wordmark, text links and their underlines, the active-nav underline, focus outlines, the "Ver proyecto" affordance, service and stack icons, and the reel progress fill. Hover deepens it in light (accent-hover) and lightens it in dark (dark-accent-hover).
- **Blue Wash** (accent-soft): background of the project-type badge ("Sitio web", "Aplicación web"), with Identity Blue text.

### Secondary
- **WhatsApp Green** (wa, hover wa-hover / dark-wa-hover) with **Forest Ink** text (on-wa): every WhatsApp action and nothing else: nav button, hero CTA, floating button, contact and project CTAs.

### Neutral
- **Paper White** (bg) / **Deep Navy** (dark-bg): page ground.
- **Slate Band** (surface) / **Navy Band** (dark-surface): alternate section bands (Proyectos, Trayectoria), media wells, browser-frame bars, outline-button hover.
- **Card** (card) / **Lifted Navy** (dark-card): cards, segmented control, outline buttons.
- **Slate Ink** (ink / dark-ink): headings and primary text; also the fill of the primary button and the active segment.
- **Slate Muted** (muted / dark-muted): body copy, leads, second line of the hero H1, nav links at rest.
- **Slate Subtle** (subtle / dark-subtle): metadata, hostnames, info labels, location and response-time line.
- **Hairline** (line / dark-line) and **Strong Hairline** (line-strong / dark-line-strong): dividers, band borders, outline-button stroke, reel dots.
- **Tag Slate** (tag, tag-ink): tag pills and hover wash for nav links, icon buttons and segments.
- **Ink Panel** (panel, panel-ink, panel-muted): the dark contact and project-CTA panels. In light it is slate-900; in dark it becomes the card navy so the panel still reads as a raised block.

### Named Rules
**The Green Means WhatsApp Rule.** WhatsApp Green appears only on WhatsApp actions. No success states, badges, icons or decoration use it, and no WhatsApp action uses any other color.

**The One Identity Rule.** Blue is the only accent. It marks identity, navigation state, links and focus; it is never a button fill.

## Typography

**Display Font:** Hanken Grotesk (variable 100–900, self-hosted, with ui-sans-serif, system-ui fallback)
**Body Font:** Hanken Grotesk
**Label/Mono Font:** none; tabular numerals (`font-variant-numeric: tabular-nums`) for counts and phone numbers.

**Character:** A single humanist-leaning grotesk that reads friendly at body size and compact, confident and engineered when set bold with tight tracking.

### Hierarchy
- **Display** (700, 2.5rem mobile → 3rem → 3.5rem desktop; detail H1 up to 3.75rem; line-height 1.04, -0.035em, balanced): hero greeting and project titles on the detail page and next-project link.
- **Headline** (650, 2rem → 2.5rem at 768px for section titles; 1.75rem for detail subsections and mobile menu links; line-height 1.1, -0.028em, balanced): section titles and panel headings.
- **Title** (600, 1.25rem in cards and services, 1.0625rem in role lists and reel caption; line-height 1.25, -0.015em): card titles, service names, role titles.
- **Lead** (400, 1.125rem, line-height 1.6, pretty wrap): the paragraph under every section title; muted color.
- **Body** (400, 1rem, line-height 1.6; long project text at 1.125rem capped at 65ch): running copy.
- **Label** (600, 0.9375rem, line-height 1): buttons, segmented control, "Ver proyecto", nav links at 500.
- **Caption** (500, 0.8125rem): tags, hostnames, counts. Field labels use 600 at 0.875rem.

### Named Rules
**The Weight Not Family Rule.** Hierarchy comes from weight (400 / 500 / 600 / 650 / 700) and tracking within one family. Never add a second display face.

**The Sentence Case Rule.** No uppercase labels and no wide letter-spacing anywhere; tracking is only ever negative, on headings and the wordmark.

## Layout

A single centered container (max 1152px) with horizontal gutters of 20px mobile, 24px from 640px, 32px from 1024px; the nav, every section and the footer share it. Sections stack on a vertical rhythm of 80px, rising to 112px from 768px. Bands alternate: white sections (Inicio, Servicios, Contacto) and slate-band sections with top and bottom hairlines (Proyectos, Trayectoria).

Desktop compositions use a 12-column grid split 6/6 (hero, contact), 5/7 (Trayectoria), or 7/5 and 8/4 (project detail). The project grid is 6 columns at 768px+ with 24px gaps (28px at 1024px), mixing two wide cards per row with rows of three. Everything collapses to one column on mobile; hero CTAs go full width below 640px.

Internal spacing steps by 4px: 6px tag gaps, 12px CTA gaps, 20–24px card padding, 48px between section header and content. The sticky nav is 64px and anchored sections offset by that height.

## Elevation & Depth

Hybrid by mode. In light, depth is a soft, slate-tinted drop shadow and cards have no border. In dark, the base small shadow is removed, cards gain a 1px hairline border, and only deep black ambient shadows remain for lift. Tonal layering (bg → surface → card) does the rest in dark.

### Shadow Vocabulary
- **Rest small** (`0 1px 2px rgb(15 23 42 / 0.05)`; none in dark): outline buttons.
- **Card** (`0 1px 2px rgb(15 23 42 / 0.04), 0 8px 24px -10px rgb(15 23 42 / 0.16)`; dark `0 10px 30px -14px rgb(0 0 0 / 0.6)`): project cards, info card, stack card at rest.
- **Lifted** (`0 2px 6px rgb(15 23 42 / 0.05), 0 24px 48px -16px rgb(15 23 42 / 0.26)`; dark `0 24px 56px -20px rgb(0 0 0 / 0.75)`): card hover, hero reel frame, detail screenshots.
- **WhatsApp glow** (`0 1px 2px rgb(5 46 22 / 0.12), 0 6px 16px -8px rgb(37 211 102 / 0.7)`): WhatsApp buttons only.
- **Floating** (`0 2px 6px rgb(5 46 22 / 0.18), 0 14px 32px -10px rgb(5 46 22 / 0.45)`): the floating WhatsApp button.

### Named Rules
**The Shadow-In-Light, Border-In-Dark Rule.** Light mode separates surfaces with soft shadow and no stroke; dark mode separates them with a hairline (dark-line) and tonal steps. Never put both a visible border and the card shadow on a light-mode card.

## Shapes

Gently rounded throughout, increasing with size: 8px for small controls (nav links, icon buttons, small buttons, segments), 10px for buttons, fields and pager buttons, 12px for the segmented control shell, 14px for cards, screenshots and the reel frame, and 24px for the two dark panels. Tags, the project-type badge and the floating button are full pills. Screenshots are always clipped by their container's radius, object-fit cover anchored to the top. The only recurring silhouette is the browser frame: a surface-colored bar with three neutral dots and a centered address pill.

## Components

### Buttons
Solid, compact and unmistakable; one green action per view, everything else neutral.
- **Shape:** 10px radius; small size 8px. Heights 44px (default), 52px (large), 36px (small). Label 600 weight, 0.9375rem (1rem large, 0.875rem small), icon gap 8px.
- **WhatsApp:** green fill, forest-ink text, WhatsApp glyph, green glow shadow. Hover shifts to wa-hover.
- **Outline:** card fill, 1px strong hairline, ink text, rest-small shadow. Hover moves the border to subtle and the fill to surface. Used for "Ver proyectos", GitHub, LinkedIn, "Visitar sitio".
- **Primary:** ink fill, bg text; hover mixes 14% toward bg. Neutral non-WhatsApp CTA (not-found page).
- **Panel:** inverse button on the dark panel, panel-ink fill with panel text in both modes; the contact form submit.
- **Hover / Focus / Active:** 160ms color transitions; active presses 1px down; focus is a 2px accent outline at 3px offset (panel-ink on panels).
- **Icon button:** 40px square, 8px radius, muted icon; hover adds tag wash and ink.

### Chips
- **Tag:** pill, tag background, tag-ink text, 0.8125rem/500, 28px tall. Strong variant (Trayectoria stack groups) is 32px, 0.875rem/600, ink text.
- **Project-type badge:** pill, blue wash with Identity Blue text, 600 weight, with a 14px globe or app-window icon.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** card.
- **Shadow Strategy:** Card shadow at rest, Lifted on hover (light); hairline plus ambient shadow in dark.
- **Border:** none in light, dark-line in dark; media sits above a 1px line divider on a surface well.
- **Internal Padding:** 20px mobile, 24px from 640px.
- **Project card:** 16:10 screenshot, title + type badge, muted description, "Rol:" line, tag list, footer with blue "Ver proyecto →" and subtle hostname link. The whole card is the link (stretched title); hover lifts 3px, scales the image 1.025, nudges the arrow 3px.
- **Panel:** 24px radius, ink panel; hosts the contact block (with a white 12% divider before the form at 1024px+) and the project-detail CTA.

### Inputs / Fields
- **Style:** fields live only on the dark panel: white 6% fill, white 16% stroke, 10px radius, 44px min height, panel-ink text, labels 0.875rem/600 above.
- **Focus:** border becomes panel-ink, fill rises to 9%, plus a 3px white 14% ring; hover raises the stroke to 30%.
- **Select:** native appearance removed, custom 18px chevron in panel-muted.
- **Error:** red-400 border with red-300 message below.

### Navigation
- **Bar:** sticky, 64px, bg fill; after scrolling it turns 85% translucent with backdrop blur and a hairline bottom border. Wordmark "Aldo" in ink with ".DEV" in Identity Blue, 1.25rem/700, -0.03em.
- **Links:** 0.9375rem/500 muted, 8px radius; hover ink with tag wash; the current section is ink with a 2px blue underline inset under the label.
- **Right side:** theme toggle icon button, then the small WhatsApp button (a 40px green icon tile below 640px).
- **Mobile:** a full-height sheet under the bar with headline-sized links separated by hairlines, a blue dot on the current one, and a full-width large WhatsApp button at the bottom; enters with fade and 6px rise.

### Segmented Filter
A card-colored shell (1px line, 12px radius, 4px padding) holding 36px segments with counts in tabular numerals at 70% opacity. Rest is muted, hover is tag wash; the pressed segment fills with ink and bg text. Filtering animates cards to their new positions with view transitions.

### Hero Reel
A browser-frame carousel of real project screenshots with the Lifted shadow: surface bar with three dots and an address pill showing the host, a 16:9 media area cross-fading slides over 700ms, then the project title and type below beside segmented progress tracks (24×3px, blue fill timed to 5.2s) and a pause button. Pauses on hover, focus, hidden tab and user request; does not autoplay under reduced motion. Clicking opens the project with a shared-image view transition.

### Floating WhatsApp Button
A 56px green pill fixed bottom-right (respecting safe areas), icon only on mobile, icon plus "Escríbeme" from 640px. Hidden while any WhatsApp CTA marked as on-screen (hero, contact, project CTA) is in view or the mobile menu is open; appears with fade and a 12px rise/scale over 320ms.

### Motion
State transitions run 160ms ease; lifts and reveals use ease-out-quint (`cubic-bezier(0.22, 1, 0.36, 1)`) at 200–420ms. Route changes cross-fade in 220ms while the project screenshot morphs from card or reel into the detail hero over 460ms; nav and floating button are excluded from the transition. Under prefers-reduced-motion all animations and transitions collapse to 1ms.

## Do's and Don'ts

### Do:
- **Do** keep WhatsApp Green exclusively for WhatsApp actions, and give every WhatsApp action that green.
- **Do** use Identity Blue for the name, links, current nav state, focus and project-type badges, at small proportions.
- **Do** show real project screenshots in 14px rounded containers, cropped from the top.
- **Do** state type, role and stack on every project surface.
- **Do** use shadow for depth in light and a hairline plus tonal step in dark.
- **Do** set headings in Hanken Grotesk 650–700 with negative tracking and balanced wrapping.
- **Do** honor prefers-reduced-motion: no autoplay, no movement.

### Don't:
- **Don't** use green for success, decoration or any non-WhatsApp control.
- **Don't** fill buttons with blue; the button family is green, ink, outline and panel.
- **Don't** add uppercase eyebrows, kickers or widely tracked labels above headings.
- **Don't** add a second typeface or decorative imagery that competes with the screenshots.
- **Don't** bring back the gray studio look this world replaced.
