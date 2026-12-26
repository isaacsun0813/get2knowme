# Website redesign

The application is in `my-site/`. Read `docs/redesign/REVIEW.md` for the current
implementation and review choices, `docs/redesign/HANDOFF.md` for the supplied
design brief, and `docs/redesign/TOOLKIT.md` for tools and research. The supplied
handoff and the user's latest feedback take priority over the original provisional
direction in DESIGN_DIRECTION.md.

Isaac's latest review explicitly preserves the original Earth palette and free
flight. Keep the vivid blue ocean and yellow-green land from the GLB; add lighting
without replacing its material colors. He likes the quieter interface, wants
stronger handwriting, and likes the hand-drawn Earth motif. The site has one
quiet style, with Career as the reference: thin navy pen lines, soft pencil color, small
cute drawings and small headings. He found giant lettering, heavy black outlines, paint
swipes and the poster Logbook "over the top". Never draw him or any person's face: he
found it creepy. Use objects, or the glider with its blank helmet. Projects is
one small drawing and a few plain sentences per project, no dialog, and a CarbonSight
toy that moves a GPU from coal power to wind power. He dislikes italic or naturally slanted lettering: use
upright Patrick Hand with Gochi Hand headings. Prefer uneven placements and
small drawings over repeated cards and rigid visual hierarchy. His private
letter is visual inspiration only; keep its wording and images out of the site. Keep it readable and interactive on phones.
The latest home direction is an atlas drawing/lettering loading moment that fades
automatically into a centered Earth. Isaac removed the Explore menu and the header
bar: only the wordmark floats over the full-screen sky. There is no inspect mode: he
found it too complex. "Take flight", drawn in the same pen as the
globe logo (`TakeFlightDrawing`), sits at the bottom left with animated WASD keys above it that go down with the real keys, and
the map is a small drawn button in the bottom-right corner. After a few seconds a small
bubble offers `/simple`, the whole site as one plain page (`HomeControls.tsx`). The map (`PlacesMap.tsx`, also M in flight) and the landmarks themselves
start an autopilot glide (`gliding` mode) that opens the page on arrival. In the
air, the city name stands above the page name ("about me" plus an Enter key, or an arrow on
touch), which opens it early. Isaac found it all on one line with "Open" cluttered, but wants the city kept. The no-WebGL fallback lists pages directly. The wind
speaker sits in the top-right corner. Page wording lives in `my-site/src/content/`
(one file per page) so Isaac can edit text without touching layout code. The latest globe review rejects near-black shading and paper overlays.
Use broad neutral fill and a softer live sun, retaining visible blue/green night
colors. Take flight stays easy to spot (a tiny text version felt awkward) but in thin pen lines; no taped cards,
scenic-route badge or tilted paper controls. Lighting follows the live sun; the overview initially faces the paraglider’s starting position, independent of the live sun. Nighttime should have
warm, subtle city-light clusters and occasional sparkly glints, fading out in
daylight. Keep night visibly dimmer than day without crushing the palette. Reduced-motion mode keeps the lights steady.

Codi uses the original Saratoga dog geometry with a procedural skeleton and yard
route in `world/codi.ts`. Preserve its four source material groups and check
actual deformed vertex bounds if changing the route or rig. Banking and steering
ease through `FlightState.bank`; the model rolls by its negative to lean into
the turn. Do not restore input-driven instantaneous roll. The front yard is
expanded independently of the house, and Codi's head motion must remain continuous
when his walking/resting phases change. Preserve the visible left/right head scan.
Flight framing aims at the transformed visual center of the full paraglider.
Do not scale the Canvas ancestor during the opening: R3F measures the scaled
bounds and leaves the render smaller than the viewport. Use the opacity fade.
Camera entry/exit uses a spherical travel arc with continuous
framing; reduced motion skips it. Clouds, Chicago's N, redwood breeze, windsock
and water should remain gently alive outside flight, pausing behind notes/menus.

The soundtrack is removed. Flight uses quiet speed-responsive Web Audio wind,
started by a flight gesture and muted by the speaker. Fade it out when
paused, landed, viewing notes/menus, or in a hidden tab. The sky backdrop is CSS
behind the canvas, separate from the Earth materials: `SkyTint` sets how much of the
visible face is in daylight, shifting it between pale blue, a peach dusk glow and a
soft lavender night with faint stars. Keep it light enough for the ink text on top.
The renderer uses Neutral tone mapping, and a camera-following fill light keeps the
night side readable while the sun light alone places day and night.

The Logbook (formerly Adventure) says who Isaac is: "I'm an adrenaline junkie". It has
a plain heading with the glider, three sports, and a pile
of 17 photos you throw aside (`PhotoPile.tsx`). Its small object
drawings are in `SketchArt.tsx`. `#adventure` redirects to `#logbook`.
Content lives in `src/content/logbook.ts`.

The world reacts to the glider (`world/summit-snow.ts`): crossing the Zurich summit blows snow off. Braking over the meadow lands. Isaac
found landmarks jumping up and down odd: do not bring that back.

Antarctica is ice (`world/antarctica.ts` tints it; the GLB is unchanged) with two
penguins at the pole (`world/Penguins.tsx`): penguins are his favorite animal. They flap when
the glider passes. Isaac tried a Penguins page and cut it: do not bring it back.

Three small flocks of birds circle the globe (`world/Birds.tsx`) and hold still when paused
or with reduced motion. Isaac tried a throwable paper plane that circled the globe and found it weird: keep the
plane on Vibes a still drawing. He passed on photos around the globe, thermals and live
power-grid data as too much or too complex.

Pages are sheets of paper that slide up over the globe a little crooked and straighten
(`sheet-motion.css`, keyed on `data-motion` on `.journal-view`), then slide back down on
close. Isaac disliked the earlier roll that dropped in and unrolled. Reduced motion uses a plain fade. The sheet is rotated and translated, so
no page may hold a Canvas.

Every page has the lined paper background (`--ruling` in `globals.css`), by Isaac's
request. About and Vibes text also sits on the lines, using multiples of `--rule`.

Tests are end-to-end only and check that something works. Do not add tests for styling,
animation timing or internal math. Search engines may index the site.

Use the project skills in `.agents/skills/` as needed:

- `isaac-design`: design rules, critique and 3D handoff for this site. Sources are in
  `docs/redesign/isaac-design/SOURCES.md`.
- `frontend-design`: visual composition and typography.
- `vercel-react-best-practices`: relevant React/Next.js performance rules.
- `webapp-testing`: browser reconnaissance guidance. This repo uses the existing
  Node Playwright commands; installing Python Playwright is unnecessary.

Keep the existing stack unless a concrete requirement justifies a change. Make
refactors in working slices; keep content, rendering, and input responsibilities
readable. Do not apply performance rules speculatively or introduce a component
framework just to obtain a style. Preserve actual portfolio facts and links.

For UI changes, inspect desktop and phone screenshots and exercise the affected
interaction. For 3D changes, validate the GLB files and inspect real rendering;
a valid canvas context alone does not prove scene correctness. Record what ran
and any remaining gaps. Keep generated reports in the ignored artifact folders.

The user requested a local, uncommitted review build. Do not commit, create a
PR, push, or deploy unless a later user instruction authorizes that action.

The site downloads `earth.glb`, built from `models-source/sickEarthFile3.glb` with
`npm run build:earth`. Keep the night-light binary reproducible: after changing Earth geometry, world scale
or landmark positions, run `npm run build:night-lights` in `my-site/` and verify
with `npm run check:night-lights`. Do not move surface raycasting back into render.
Use `npm run format` / `npm run format:check` for source styling. Graphics
error isolation is shared in `SceneErrorBoundary`; keep the globe in its own boundary instance.

Touch devices start on a lighter globe (`QUALITY` in `world/render-quality.ts`).
Keep adaptive quality measurements limited to continuous, unpaused flight.
Overview uses demand rendering, so its intentional idle frame rate
must not trigger quality changes. Preserve live sun invalidation when caching
world shadows. Keep the original Earth geometry and materials in economy mode.

Isaac likes the existing code-drawn SVGs: preserve them and add restrained touches
in that same style rather than replacing them with copies of his letter. Remove the added bird doodle. Keep
Take flight off-center over a full-height canvas; do not reserve a bottom strip or
cover the Earth with a gradient. Enter opens the nearest page while flying,
except when focus belongs to an interactive control.
Test iPhone WebKit touch layouts in portrait and landscape when changing controls.

Career is a hand-drawn "timeline": Northwestern, Meta, Accelerating the
Transition, his paragliding license (May 2026), Foxglove, and an unfinished pencil sketch for what's next. The Foxglove stop is the
company logo. The glider hops
between stops and one note is open at a time. Isaac removed Lumentum, Relativity,
PrizeSole and Intel from it. Northwestern mentions only the ETH Zurich semester alongside
the degree; do not restore diffusion-model research.
Do not restore the former career/personal goals disclosure.

The latest globe review restores a light blue-gray sky (#edf3f5), dark ink world
controls, and cream journal pages. Keep the first overview camera on the paraglider's surface
normal, rather than rotating it with the sun. Floating decorative cloud meshes
do not cast ground/ocean shadows; their oversized shadows were mistaken for
night shading. Live sunlight, atmospheric rim and city lights share one sun vector.
