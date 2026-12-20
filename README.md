# Resume — Vansham Aggarwal

My portfolio site. React (Create React App), one page, deployed on Vercel
at https://vanshamaggarwal.vercel.app/

Sections: about, services, experience, selected work, skills, education,
contact. The hero has a small Three.js scene (wireframe icosahedron, orbit
rings) that follows the cursor and pauses when it's off-screen.

## Running it

```bash
npm install
npm start      # dev server on localhost:3000
npm run build  # production build into build/
```

Vercel picks up pushes to `main` and redeploys. Framework preset: Create
React App, no extra config needed.

## Where things live

- `src/App.js` — all the content. Projects, services and skills are plain
  arrays at the top of the file; edit those first.
- `src/components/HeroVisual.js` — the Three.js hero.
- `src/App.css` — all styling, including responsive rules.
  (`src/responsive.css` is left over from the old version and is no longer
  imported — safe to delete.)
- `public/index.html` — title, meta tags, fonts.

## To update

- **Résumé PDF:** the hero links to `/Vansham_Aggarwal_Resume.pdf`. Drop the
  current PDF into `public/` with exactly that name.
- **Optum role:** the Experience section is deliberately brief. Add team,
  dates and a couple of concrete bullets in `src/App.js` where the TODO
  comment is.
- **Old dependencies:** `animate.css`, `react-scrollspy`, `react-spinners`,
  `react-typed`, `typed.js` and Font Awesome are from the previous version
  and aren't used anymore. They're still in `package.json` so the lockfile
  doesn't break; prune them with `npm uninstall` when convenient, then
  commit the updated `package-lock.json`.

Design: warm paper background, ink text, burnt orange accent, deep teal
secondary. Fraunces for headlines, Archivo for body, JetBrains Mono for
labels. No purple gradients, promise.
