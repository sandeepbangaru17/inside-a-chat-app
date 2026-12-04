# Inside the Apps

**Live site:** https://sandeepbangaru17.github.io/inside-the-apps/

Interactive, step-through courses on how everyday apps work under the hood. Pick an app, then follow real data through animated isometric diagrams: where it is stored, who can read it, and what happens when you delete it. Each course has its own colour theme, in light and dark.

| Course | Modelled on | Theme | Status |
|---|---|---|---|
| **Inside a Chat App** | WhatsApp | green | complete: 12 modules, 43 lessons, What if?, practice, cheatsheets; facts checked 2026-12-04 |
| **Inside a Photo App** | Instagram | pink | complete: 34 lessons, What if?, practice, cheatsheets; facts checked 2026-12-04; plan in [docs/photo-course-plan.md](docs/photo-course-plan.md) |
| **Inside a Disappearing-Photo App** | Snapchat | yellow | complete: 32 lessons, What if?, practice, cheatsheets; facts checked 2026-12-03 |
| **Inside a Cloud Drive** | Dropbox | blue | complete: 35 lessons, What if?, practice, cheatsheets; facts checked 2026-12-04; plan in [docs/drive-course-plan.md](docs/drive-course-plan.md) |

## What's inside a course

| Section | What it does |
|---|---|
| **Learn** | Step-by-step lessons. Progress is saved in your browser, separately for each course. |
| **What if?** | A playground. In the chat course: change one condition (offline, deleted, edited, view once, group, backup, disappearing timer, linked laptop) and see every copy of the message that exists afterwards. In the disappearing-photo course: a snap, chat or Story, opened or not, screenshotted, saved or filmed, and see what is left on Snap’s servers, on phones and outside the app. |
| **Practice** | Five questions per module, shuffled on every attempt, each with an explanation and a link back to the lesson. |
| **Cheatsheets** | Printable reference cards. |
| **Search** | `Ctrl K` or `/` searches every lesson step and cheatsheet in the course and jumps straight to the match. |
| **Sources** | Every specific fact checked against official sources, with the result and the date. |

## Accuracy

Every step carries a badge:

- **Documented**: stated by the company (security whitepaper, privacy policy, Help Center)
- **Widely reported**: engineering talks, research papers, reputable reporting
- **Model**: a simplification to teach the idea (internal server design is not public)

Product limits change. The chat course's numbers were last checked against the WhatsApp Help Center, the privacy policy and the encryption whitepaper (v10, Oct 2026) on **2026-12-03**. The full list of checked claims and their sources is on the in-app Sources page and in [`src/courses/chat/sources.ts`](src/courses/chat/sources.ts). If something is out of date, the official Help Center wins. Corrections are welcome.

The original chat course plan is in [whatsapp-system-design-simulator.md](whatsapp-system-design-simulator.md).

## Develop

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

No runtime dependencies beyond React. Everything is static and works offline once loaded.

**Links:** `#/` is the app picker and `#/chat` is the chat course. `#/chat/lesson/1.1` opens a lesson and `#/chat/lesson/1.1/4` opens step 4 (the address follows the step you're on). Other sections are `#/chat/whatif`, `#/chat/practice`, `#/chat/practice/05`, `#/chat/cheatsheets` and `#/chat/sources`. Links from before there were several courses (`#/lesson/1.1`, `#/whatif`…) still work and open the chat course.

**Keyboard:** ← → steps, `R` replay, `Space` pause, `Ctrl K` or `/` search, `Esc` closes the menu or search.

## Project layout

```
src/
  engine/          isometric projection, actor drawings, diagram + animation timeline, types (shared)
  courses/
    index.ts       the list of courses: names, the app each is modelled on, topics, available or not
    kit.ts         shared course types and coursePack(), which turns a course folder into a pack
    chat/          the chat course
      index.ts       the pack the shared pages load (lessons, quizzes, cheatsheets, sources, What if?)
      lessons/       one file per lesson (picked up automatically), plus shared cast/stages
      curriculum.ts  modules and lesson order
      quizzes.ts     practice questions
      cheatsheets.ts reference cards
      whatif.ts      the What if? model: settings in, copies + story + diagram out
      sources.ts     official sources and the result of each fact check
    snap/          the disappearing-photo course, same layout
  ui/              pages and components (picker, lesson view, step panel, What if?, practice, search…)
  lib/             hash routing, course context and links, search index, progress and theme
  styles/          theme tokens (a neutral palette plus one palette per course, light and dark), layout, diagram
```

**Themes:** the app sets `data-course` on `<html>` (and each picker card carries its own), and `styles/theme.css` swaps every colour token for that course. Every palette sets the same tokens; text colours meet WCAG AA contrast (4.5:1).

**Adding a lesson:** create `src/courses/<course>/lessons/<id>-<slug>.ts` (e.g. `05-2-delete-for-everyone.ts` for lesson 5.2) exporting a `Lesson`. Files in that folder are registered automatically and each loads on demand as its own small chunk. Menus read titles and step counts from `curriculum.ts` without loading lessons, so keep that entry's title and step count in line with the file; the dev server warns in the console if they drift. If the lesson states a specific limit or number, add a check for it to `sources.ts` so it appears on the Sources page.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages. In the repository settings, set **Pages → Source** to **GitHub Actions**. The build uses a relative base path, so it works under any repository name.

---

Independent educational project. Not affiliated with or endorsed by WhatsApp, Meta, Instagram, Snap or Dropbox.
