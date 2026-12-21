# Portfolio site: working rules

Personal project site for Dhruv Dadlani. Astro (static), deployed to GitHub Pages at https://dhruvdadlani.com on every push to `main`.

## Updating content
- Add or edit a project: one markdown file in `src/content/projects/`. Frontmatter fields are defined in `src/content.config.ts` (title, summary, status, tags, order, optional year and links). Body text is the expanded description.
- Images: put them in `public/images/<project-slug>/` and reference them as `/images/<project-slug>/file.jpg` in the markdown, with alt text.
- The "now" line, intro and name live in `src/data/site.json`.
- Only write what Dhruv has actually said about a project. Do not invent details, dates or results.

## Design rules
- Direction: an engineering drawing sheet. Title block at the top, projects as a ruled register, not cards.
- Type: Barlow Condensed for headings, Source Serif 4 for body. Both are self-hosted through @fontsource.
- Colors come from the CSS variables in `src/styles/global.css` (paper, ink, muted, tint, one blue accent). Do not add gradients, glass effects, drop shadows, emoji icons, or scroll animations.
- Copy is plain and specific. No marketing words ("powerful", "seamless", "passionate").
- Keep it accessible: visible focus, semantic HTML, works without the filter script.
- Do not restructure components or add dependencies unless asked.

## Workflow
- Run `npm run build` before every push. Never push if it fails.
- Small, clearly named commits straight to `main`.
