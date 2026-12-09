# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who might hire Aldo Ramos as a freelance developer, arriving from a shared link, a search, or a referral, usually on a phone:

- **Businesses and SMEs in Peru** that need a website or a custom system (sales, cash register, reports, role-based access).
- **Startups and remote companies** (LATAM or abroad) looking for a freelance full stack or backend developer for APIs and web apps.
- **Agencies that subcontract** development of what they design.

Their job: decide in a few minutes whether this developer can build what they need, see proof in real projects, and start a conversation.

## Product Purpose

Aldo.DEV is Aldo Ramos's personal portfolio and his freelance client-acquisition tool. It shows his real projects clearly, tells his path as a full stack developer, and turns a convinced visitor into a WhatsApp conversation. Success means a qualified client writes on WhatsApp.

## Positioning

Desarrollador Full Stack | Especialista en Backend. Creo APIs y aplicaciones web rápidas, seguras y escalables. Código limpio, comunicación clara y entregas a tiempo.

(This is the user's own description, to be used verbatim.) The site is one person, first person singular ("yo"), not a studio. The difference from a generic web freelancer: backend and infrastructure depth (APIs, DevOps, cloud) behind both marketing sites and business systems.

## Operating Context

- Contact happens on WhatsApp first (`wa.me` link with a prefilled message), email and phone second.
- Based in Arequipa, Perú.
- Visitors compare several freelancers; projects are the main evidence they judge.
- Deployed as a static Vue SPA on Cloudflare (Wrangler assets, SPA fallback for `/project/:slug`).

## Capabilities and Constraints

- Vue 3 + Vite + Tailwind v4 + vue-router; lucide icons. Home with sections plus one detail page per project (`/project/:slug`), all content in `src/data/`.
- Keep: services (each linked to example projects), the home project reel, light/dark mode.
- Removed by the user: the "Proceso" section.
- Language: Spanish. **Open decision:** an English version for remote clients and agencies was not requested; do not build it unasked.

## Brand Commitments

- Name: **Aldo.DEV** (replaces "TIKA Digital").
- Voice: first person singular, direct, plain Spanish; no agency "nosotros".
- WhatsApp contact must be highly visible throughout the site.
- Minimal design centered on the projects and on his path as a full stack developer.
- Chosen on purpose: the category-standard developer portfolio, executed at full craft. Craft references: brittanychiang.com and leerob.com.

## Evidence on Hand

- Seven real projects with screenshots in `src/assets/projects/` and data in `src/data/projects.ts`: GHG, TransPort ERP, Gemma, TradeVault, Territorial, DGA, NIMBRA (four with live external sites).
- Experience: **2 years**, working in roles as **Full Stack, Backend and DevOps developer**. No company names or dates were given; do not invent them.
- Skills: .NET, Java, React, Vue, Astro, Python, Go, Docker, AWS, Kubernetes, GitHub Actions, Jenkins, Terraform (plus those listed per project).
- Contact: email, phone and WhatsApp number in `src/data/site.ts`. GitHub: https://github.com/ARamosA0. LinkedIn: https://www.linkedin.com/in/aldo-dylan-ramos-aro-0b7369216/.
- Existing claim kept from the current site: replies within 24 hours.
- Absent, never fabricate: testimonials, client logos beyond the projects, prices, client counts, metrics, certifications, company names.

## Product Principles

1. Projects are the proof: every project is shown with what it is, his role, and the stack, at a glance.
2. One action: WhatsApp is always one tap away, on every screen.
3. Real over claimed: only facts the user gave; no inflated numbers.
4. Backend depth is visible: the stack and infrastructure work behind each interface are shown, not just the screenshot.
5. One person speaking: first person, clear and direct, matching "comunicación clara".

## Accessibility & Inclusion

Keep what the site already does: skip link, keyboard navigation (arrow keys between projects), reduced-motion support, pausable carousel, WCAG AA contrast in both themes.
