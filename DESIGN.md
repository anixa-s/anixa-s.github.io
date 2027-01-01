# Editorial Research & Builder

## Intent

Anika Singh's site should read like an annotated research notebook: precise, warm, and quietly expressive. The visual system balances a student-researcher profile with a builder's index of projects, people, and experiments.

## Palette

- Warm stone background: `#F7F5F0`
- Charcoal ink: `#141414`
- Hairline border: `#E2DFD7`
- Burnt-orange accent: `#E14D2A`
- Muted stone: `#6E6A63`
- Paper surface: `#FBFAF7`

Avoid purple/blue gradients and loud neon treatments. Burnt orange is the primary action and emphasis color; use it sparingly.

## Type
- Instrument Serif for display headings and editorial pull quotes.
- Plus Jakarta Sans for body copy, navigation, and controls.
- JetBrains Mono for dates, roles, labels, and other metadata.

The body should stay readable at 16–18px with generous line height. Headings should be expressive but not oversized enough to crowd the page.

## Layout

- Desktop uses an asymmetric split: a sticky left sidebar at roughly 35% width and a scrollable right column at roughly 65%.
- Mobile collapses to a single flow with the sidebar becoming the first section.
- Prefer hairlines, rules, underlines, and whitespace over panels.
- Experience and research appear as typographic rows.
- Projects use interactive index rows that expand on hover/focus/click without hiding the project title.
- BlazeAI gets one quiet spotlight section with a custom inline SVG topographic/satellite visual.

## Motion and interaction

- Use short, low-distance transitions for row expansion, underline reveals, and color changes.
- Respect `prefers-reduced-motion: reduce`.
- Keep hover states useful on touch devices by making the same details available on focus/click.

## Content

Keep the supplied bio, résumé, GitHub, LinkedIn, Substack, Contact links, experience rows, BlazeAI spotlight, ACL Anthology paper, skills, and three clearly labeled Framer project slots. Resume links should target `/Anika-Singh-Resume.pdf`.
