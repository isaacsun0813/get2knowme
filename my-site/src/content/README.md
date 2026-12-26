# Site text

Each page's words live in one file here. Edit the text in quotes and save; the
dev server reloads the page.

| Page     | File          |
| -------- | ------------- |
| About me | `about.ts`    |
| Projects | `projects.ts` |
| Career   | `career.ts`   |
| Logbook  | `logbook.ts`  |
| Vibes    | `vibes.ts`    |
| Penguins | `penguins.ts` |

Other text:

- Page names and city names (map labels): `src/app/world/data.ts`
- Logbook photos and captions: `logbook.ts`
- Home screen lines ("a personal atlas", "Take flight"): `src/app/WorldExperience.tsx`
- Search results, link previews and AI agents: `src/app/site.ts`. Update it when your
  job changes. `/llms.txt` is built from the files here.

Layout and styling stay in `src/app/journal/`. You shouldn't need to open those
files to change wording.
