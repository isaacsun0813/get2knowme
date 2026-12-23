---
name: isaac-design
description: Design, build and critique Isaac's portfolio (3D paraglider globe plus hand-drawn scrapbook pages) so it feels like one playful, handmade world. Use for any visual, layout, motion, illustration, copy or interaction change in this repository, and for reviewing screenshots of it.
---

# Isaac's World

One sentence to test every choice against:

> A toy globe you fly around, and the sketchbook its pilot keeps.

The globe is the toy: solid, bright, chunky, alive. The pages are the sketchbook:
pen, paper, photos, a few things you can pick up. Same pilot, same colors, same
sense of humor in both.

"Nintendo-esque" here means how it behaves: one clear idea per screen, instant
response to touch, bright solid color, plain friendly words, small surprises. It
does not mean Nintendo characters, logos, fonts, pixel art or copied sounds.

## Who wins when advice disagrees

1. Isaac's newest message.
2. `AGENTS.md`. Then `docs/redesign/HANDOFF.md` and `REVIEW.md` (long; the later
   sections replace the earlier ones). `DESIGN_DIRECTION.md` is superseded.
3. This skill.
4. `frontend-design` and any other general design skill. Its warning about cream
   pages does not apply: Isaac chose the paper. Its other warnings do.

If Isaac's newest message contradicts `AGENTS.md`, follow the message and tell him
which line is out of date. Do not quietly pick one.

## Process

1. **Look first.** Screenshot home and the page you are changing, at 1440x900 and
   390x844. Put them side by side. Name the biggest mismatch in one sentence.
2. **Say the idea in one line:** "On this page you ___." If the blank is "read",
   "scroll" or "hover", look for a better one. If it needs "and", cut half.
3. **Offer a choice when the direction is open.** Give two or three ideas that work
   differently, not three stylings of one idea. Isaac picks. Skip this for fixes.
4. **Build the mechanic in plain boxes first**, using the real words and photos. Try
   it with mouse, thumb and keyboard. If it is dull in boxes, drawing will not save it.
5. **Draw it** with the rules below.
6. **Critique** (last section), fix, then remove one thing.
7. **Keep the lesson.** When Isaac corrects something that would apply to another
   page too, propose one line for `AGENTS.md` in his words. Never invent his reason.

## Coherence: globe and paper

- **Bring the world onto the paper, never paper onto the world.** Isaac rejected
  cards, tape, badges and tilted paper controls over the globe. "Take flight" is
  drawn in the logo's thin pen: a tiny text version felt awkward and giant marker
  lettering felt over the top.
- **Keep it quiet.** Career is the reference page: thin navy lines, soft pencil color,
  small cute drawings. No giant lettering, heavy black outlines, paint swipes or drawn
  faces of people.
- **Give each page its place's color and object.** The globe is saturated and the
  pages are nearly colorless, which is why they feel like two sites. Use one place
  color per page, as a solid fill in the main drawing and in the active state:

  | Page | Place | Color, from the GLB | Object |
  | --- | --- | --- | --- |
  | About | Saratoga | lawn `#8cbf4f` | Codi, redwood |
  | Projects | San Francisco | bridge red `#c0362c` | Golden Gate |
  | Career | Chicago | purple `#5a3494` | the N, the Bean |
  | Logbook | Zurich | windsock `#e8552f` | windsock, peak |
  | Vibes | Shanghai | pearl `#a8537f` | paper plane, Earth |

  The table picks colors; it does not ask for a landmark on every page. Isaac had the
  place markers removed from the Shanghai page. Do not bring them back.
- **The paraglider is the one character who appears everywhere.** Before inventing a
  new pointer, marker or mascot, see if the glider can do that job.
- **One pen.** Main outlines render at one width across all pages, details at one
  thinner width. Compare rendered pixels, since a `viewBox` rescales strokes. Round
  caps and joins, slightly missed corners.
- **One ink, one paper, one highlighter yellow** plus the place color. The CSS has
  drifted into about ten near-identical creams and several inks. Use the variables in
  `globals.css`; when you touch a stray hex, fold it in.
- **One light.** Paper shadows fall the same way at the same softness. Bigger lift
  means a longer shadow. Nothing glows.
- **Share the thread, not the layout.** Pen, paper, type, glider and page roll repeat.
  Composition and mechanic do not. Two pages with the same mechanic means one of them
  needs a new idea.

## Interaction: one toy per page

- **Each page gets one thing worth playing with**, and it must be made of that page's
  content. Moving it should show you something about Isaac. Everything else is quiet.
- **Borrow a picture people already know** (a level map, a photo album, a letter, a
  desk). Then no instructions are needed. If you are writing a hint longer than five
  words, the picture is wrong.
- **For a sequence such as career, do not draw a line with dots and text beside it.**
  Make it a small place to move through: every stop visible at once, one open at a
  time, the glider as your marker. Tap, arrow keys and swipe all move it.
- **Hide one small surprise per page.** It rewards curiosity, never blocks content and
  is never announced.
- **Prefer fewer modes.** No inspect step, tutorial, score or unlock.
- **The toy is never the only way in.** Every page is reachable in one click from
  home, and all content can be read without playing.

## Motion

- **React on press, not on release.** Pressable things move within 100 to 160ms: sink
  1 to 2px or scale to 0.97. No press response means it feels broken.
- **Dragged things follow the finger exactly**, keep their speed when let go, resist
  at the edges and settle once. Give them weight: a photo flutters, a shoe drops.
- **Everything can be interrupted.** A second tap reverses from where things are. Use
  transitions or the Web Animations API for this, since keyframes restart.
- **Spend the big moment on the page roll.** It is slow because it is rare. Everything
  else stays under 300ms. No fade-up on scroll and no staggered card entrances.
- **On paper, things rest until touched.** The globe is what stays gently alive.
- **One small overshoot is fine on a toy you threw.** Never on text, menus or pages.
- **Reduced motion keeps the meaning.** Show the end state or a short fade. Check that
  the toy still works.
- Pages cannot hold a Canvas, because the sheet is rotated. Use DOM and SVG. Do not
  add an animation library or a new sound without asking.

## Illustration

- **Draw Isaac's actual thing, not the category.** His dog, his wing, a CarbonSight
  screen. A trophy, leaf, lightbulb or rocket could be on anyone's site. If a stranger
  could caption the drawing correctly without the page, add a detail only he would know.
- **Add to the existing SVGs** in `InkDrawings.tsx`. He likes them, so do not swap them out.
- **No generated images, stock doodles or icon-set icons** as artwork. Real photos, his
  Blender models and code-drawn pen lines only.
- **Make it a bit worse on purpose.** Perfect curves, equal gaps and mirrored halves
  look like a machine drew them. Uneven the spacing and leave a line that overshoots.
- **Fill in blobs of flat color that miss the outline slightly.** No gradients inside
  drawings and no paper-grain images.
- **Size contrast beats scatter.** One large drawing, one or two small. Four drawings
  of equal size placed unevenly is still a grid.

## Type and copy

- Gochi Hand for titles and names, Patrick Hand for everything else. Upright only.
- Handwriting needs size: 18px or more for reading, 14px at the very least for labels.
  The CSS still sets several controls at 10 to 12px. Fix them when you touch them.
- Every page has the ruling behind it. Keep running text on it: `line-height` and gaps are multiples of `--rule`.
- Doubled letters give a font away ("too", "Zoom"). In a large title, shift or resize
  one of the pair by a pixel or two. Do not rotate it, and keep the real text for
  screen readers.
- Highlighter marks at most one phrase per screen. On every heading it means nothing.
- Never invent facts, dates or feelings. Copy lives in `my-site/src/content/`. For new
  first-person text use the `isaac-voice` skill and mark it as a draft for him.
- Say the odd specific thing. "I crashed my cousin's drone in 2nd grade" beats
  "passionate about flight". Cut any line that would fit another engineer's site.
- Labels say what happens: "Read my resume", "Back to the world". No slogans, no
  "Not X. Just Y.", no dash-joined fragments, no résumé verbs such as "leveraged".

## Phone and accessibility

- Design the phone version as its own page, not a squeezed desktop. The toy must work
  with one thumb and must not fight page scroll.
- Touch targets are at least 44px. Set `touch-action`, and turn off text selection and
  the long-press menu on draggable things only.
- Nothing may drift behind small text. Clouds currently pass under the phone links.
- Real HTML under every toy: an ordered list for a sequence, buttons for objects,
  `aria-hidden` on decoration, focus order matching reading order.
- The focus ring must be fully visible. Check that the sticky toolbar does not clip it.
- Text contrast is 4.5:1 or more. On paper `#527dab`, `#398652` and `#bd653e` all miss
  that, so use them for shapes or text of 24px and up.
- Show something hand-drawn at once while 3D loads, and show progress if it is slow.

## Tells on this site, and what to do instead

| If you see | Do this |
| --- | --- |
| A line with evenly spaced dots and heading, role, sentence blocks | One place to move through, one stop open |
| Same block repeated for every item | Let the best item be three times bigger; let one be a single line |
| Rounded outline box around a link | Ink text with a pen underline, or a drawn object |
| Cream page, thin lines, lots of empty space | Place color as a solid fill, one large drawing |
| Tilted photos with soft shadows as the whole idea | A reason for each placement: overlap, sequence, a note about it |
| Facts joined with a middle dot | A short sentence, or two lines |
| Library arrow, speaker or chevron | Draw it with the site's pen |
| Everything reacts to hover | Only things you can use react |

Paper texture, handwriting and tape are not proof of personality. Plenty of generated
sites have them now. Specific content and a working toy are what people remember.

## Critique before showing Isaac

Look at fresh screenshots and answer in writing. Any "no" gets fixed or reported.

1. Home next to this page, wordmark covered: would a stranger say it is one site?
2. Can you say "on this page you ___" in one clause, and does the page do it?
3. In three seconds, is there one thing your eye goes to first?
4. Which detail could only be Isaac's? Point at it.
5. Does the toy respond the moment you press it, by mouse, thumb and keyboard?
6. Can a hurried visitor get the facts and leave in 20 seconds?
7. What did you remove?

Then, from `my-site/`: `npm run typecheck`, `npm run lint`, `npm run format:check` and
the affected Playwright tests. Test phone WebKit in portrait and landscape. For an
already running site: `npm run inspect -- http://localhost:3000 artifacts/inspection`.
Passing checks is not proof it looks good. Report what you did not check.

## 3D changes

Keep the original Earth geometry, palette and landmark material groups. Keep the source
`.blend`, export a separate GLB, run `npm run validate:models`, and compare the real
render with the reference. Preserve node names used in code. Keep per-frame motion in
refs, not React state. `AGENTS.md` holds the lighting, Codi, camera and night-light
rules, and `TOOLKIT.md` covers Blender. Read both before touching the scene.
