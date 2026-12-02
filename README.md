# Inside a Chat App

An interactive, step-through course on how a WhatsApp-style chat app works under the hood: where messages live, how they travel, how they are encrypted, stored and deleted. Each lesson is an animated isometric diagram with a step panel.

Every step carries an accuracy badge:

- **Documented**: stated by WhatsApp (security whitepaper, privacy policy, Help Center)
- **Widely reported**: engineering talks, research papers, reputable reporting
- **Model**: a simplification to teach the idea (internal server design is not public)

The full course plan is in [whatsapp-system-design-simulator.md](whatsapp-system-design-simulator.md).

## Develop

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

Deep links: `#/lesson/1.1` opens a lesson, `#/lesson/1.1/4` opens step 4.
Keyboard: ← → steps, `R` replay, `Space` pause.

## Project layout

```
src/
  engine/        isometric projection, actor drawings, diagram + animation timeline, types
  content/       curriculum and authored lessons (one file per lesson)
  ui/            header, course tree, home, lesson view, step panel
  lib/           hash routing, progress and theme (localStorage with safe fallbacks)
  styles/        theme tokens (light/dark), layout, diagram
```

To add a lesson, create `src/content/lessons/<id>-<slug>.ts` exporting a `Lesson`, then register it in `src/content/lessons/index.ts`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages. In the repository settings, set **Pages → Source** to **GitHub Actions**. The build uses a relative base path, so it works under any repository name.

---

Independent educational project. Not affiliated with or endorsed by WhatsApp or Meta.
