# Project guardrails

## Anti-slop rules

- Do not use purple or blue gradients.
- Do not use boxy three-column card grids as the primary layout.
- Do not create drop-shadow walls; use borders, whitespace, and one or two restrained depth cues.
- Do not use emojis in headings.
- Do not invent metrics, testimonials, employers, awards, or other proof points.
- Do not add placeholder buzzwords. Prefer specific, verifiable language from the existing content or résumé.
- Preserve existing links, metadata, and content unless the user explicitly asks for a content change.
- Keep the design accessible: semantic landmarks, visible focus states, adequate contrast, and reduced-motion support.

## Build requirement

Before handing off changes, run:

```bash
npm run build
```

The build must succeed as a static GitHub Pages export. Keep `output: 'export'` in `next.config.mjs`, avoid server-only APIs, and do not add a runtime dependency on a private backend.
