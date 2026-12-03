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

Other text:

- Page names and city names (header links, globe labels): `src/app/world/data.ts`
- Logbook stops, their coordinates, photos and captions: `logbook.ts`
- Home screen lines ("a personal atlas", "Take flight"): `src/app/WorldExperience.tsx`

Layout and styling stay in `src/app/journal/`. You shouldn't need to open those
files to change wording.
