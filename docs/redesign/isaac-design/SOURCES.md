# Sources for the draft design skill

Researched 23 December 2026. Everything here is paraphrased. The rules in `SKILL.md`
are also shaped by Isaac's own feedback, `AGENTS.md`, `HANDOFF.md`, and screenshots of
the running site on the same day.

How each source was read:

- **Full**: I read the article text itself.
- **Part**: I read only some of the page or file.
- **Tool summary**: a fetch tool read the page and gave me a detailed summary. I did
  not see the original wording.
- **Excerpt**: I saw only a search result.

## Could not access

- **Reddit.** Direct requests returned 403 and the search tool refuses the domain. I did
  not work around it. No Reddit thread is cited. Hacker News comments stand in for
  "what real visitors say", which leans toward developers more than designers.
- **YouTube transcripts.** The caption file I tried came back empty, so no video was
  watched or read. Videos that looked relevant, listed as leads and not as evidence:
  - [Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg), Martin Jonasson and Petri Purho
  - [Secrets of Game Feel and Juice](https://www.youtube.com/watch?v=216_5nu4aVQ), Game Maker's Toolkit
  - [Why the Wii has the Best Nintendo Menu](https://www.youtube.com/watch?v=W0rCdJqtVcU), AquaTwist
  - [New Areas, Portfolio Devlog 11](https://www.youtube.com/watch?v=YtKgrEd7Ec4), Bruno Simon
- **Medium and UX Collective** (403): Bruno Simon's 2019 case study, an Animal Crossing
  interface essay, and "AI design isn't ugly, it's fluent".
- **Nintendo Wire** (403): a second interview with the Yoshi's Crafted World director.

## Designers and developers with visible work

### Jackie Zhang, designer in Cape Town
[From Chasing References to Finding Direction](https://tympanus.net/codrops/?p=107918), Codrops. Tool summary.

- Spent months copying the look of a vintage book cover, then dropped it because the
  style had been borrowed without its reasons. Restarted from a feeling and a real
  object (doodling on paper), and cut anything that did not fit, even finished work.
  Drew the doodles by hand over screenshots.
- Supports: the one-sentence test, "remove one thing", drawing the real thing.
- Worth knowing: this portfolio also uses Gochi Hand and notebook paper. The font and
  the paper cannot be what makes Isaac's site his.

### Tomasz Szmajda, creative developer
[Sketching the Impossible](https://tympanus.net/codrops/2026/06/11/sketching-the-impossible-a-3d-portfolio-built-without-a-single-3d-model/), Codrops. Tool summary.

- Built a walkable 3D sketchbook. Got camera and scroll working with plain shapes before
  any art. Sketches fill with color to show they can be used. Matching the drawings to
  each other was among the hardest parts.
- Supports: mechanic first, one pen, place color in the active state.
- Not taken: AI-made textures and achievements used as tutorials. Both work against
  what Isaac asked for.

### Omoniyi Daniel, web designer
[Sketchbook Style Portfolio](https://contra.com/p/L2XBqkoq-sketchbook-style-portfolio-design), Contra. Full.

- Treats the whole site as one object rather than a skin. Turns a dull list into a small
  activity: ticking each item draws more of a scene. Ends on a joke, not a sales pitch.
- Supports: one toy per page, made from that page's content.
- Caution: this is a self-written promotional case study, and it lists an AI site
  builder among its tools. It is also evidence that sketchbook sites are now common.

### Bruno Simon, Three.js developer and teacher
[Bruno's Portfolio Case Study](https://www.awwwards.com/brunos-portfolio-case-study.html), Awwwards, March 2026. Full.

- Everything in the world reacts to the same wind. Performance limits what ideas are
  possible. Interface sound can be one click with small pitch changes.
- Supports: the globe stays alive, phone speed matters.
- Not taken: building the interface in 3D, achievements and a leaderboard. Isaac wants
  simple, and his pages need real HTML.

### Rauno Freiberg, interaction designer
[Invisible Details of Interaction Design](https://rauno.me/craft/interaction-design), 2023. Full.

- Good interactions reuse things people already know from the physical world, respond
  during the gesture, keep momentum and can be interrupted. Rare actions can carry
  flourish, frequent ones should not. Some things are simply nice to fiddle with.
- Supports: drag rules, interruptible motion, borrowing a familiar picture.

### Emil Kowalski, design engineer
[You Don't Need Animations](https://emilkowal.ski/ui/you-dont-need-animations), full.
[emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT), part: about two
thirds of `emil-design-eng`, and all of `learn-taste`.

- Decide whether to animate by how often it will be seen. Most interface motion should
  be under 300ms. Press feedback around 100 to 160ms. Write a person's corrections down
  as rules, and never make up their reason.
- Supports: motion timings, spending time on the page roll only, "keep the lesson".

### Artem Shcherban, digital designer
[Designing Against the Gallery](https://tympanus.net/codrops/2026/05/02/designing-against-the-gallery-a-two-year-journey-to-a-layered-portfolio-experience/), Codrops. Tool summary.

- Gave standout work a different treatment from ordinary work, and kept the CV short
  enough to need little scrolling.
- Supports: let the best item be much bigger, the 20-second check.

### Julia Evans, programmer and zine author
[An attempt to make a font look more handwritten](https://jvns.ca/blog/2020/08/08/handwritten-font/), 2020. Part, all but the ending.

- Identical doubled letters are what reveal a handwriting font. She tried swapping
  letter shapes and was only partly happy with the result.
- Supports: the doubled-letter rule. Adjusting large titles by hand is my adaptation.

### Josh W. Comeau, developer and teacher
[Accessible Animations in React](https://www.joshwcomeau.com/react/prefers-reduced-motion/). Part.

- Motion can cause real physical symptoms, and honoring the system setting is the
  developer's job.
- Supports: the reduced-motion rule. "Keep the meaning" is my wording.

## Game makers

### Yoshi's Crafted World team: Emi Watanabe (Nintendo), Masahiro Yamamoto (Good-Feel) and others
[Nintendo Dream interview, translated by Nintendo Everything](https://nintendoeverything.com/yoshis-crafted-world-devs-on-the-art-style-kindergarten-inspiration-flip-side-gimmick-more/), three pages. Page 1 full, pages 2 and 3 part.

- They picked one source, things children make in kindergarten, and chose materials from
  it. Watanabe asked for the models to be rougher because they were too perfect for the
  idea. Yamamoto kept Yoshi recognizable rather than turning him into cardboard too.
- Supports: the one-sentence test, "a bit worse on purpose", keeping the globe a globe
  and not covering it in paper.

### Tomoaki Kuroume, Nintendo interface designer
[Iwata Asks: Wii Channels, page 2](https://iwataasks.nintendo.com/interviews/wii/wii_channels/0/1). Part, most of the page.

- With too many features to explain, the team found one familiar picture, rows of TVs in
  a shop, and the whole menu followed from it.
- Supports: borrow a picture people already know.

### Shiro Mouri, director, Super Mario Bros. Wonder
[Ask the Developer: Super Mario Bros. Wonder](https://www.nintendo.com/my/interview/aqmx/index.html). Part.

- Wanted at least one thing in every course that would surprise or delight.
- Supports: one small surprise per page.

### Koji Ise, lead interface designer, Metaphor: ReFantazio
[GDC 2025 talk, reported by GamesRadar](https://www.gamesradar.com/games/jrpg/the-lead-ui-designer-on-metaphor-refantazio-had-never-designed-for-a-game-before-he-just-rolled-up-and-made-some-of-the-best-ui-ive-ever-seen-in-a-jrpg). Part of the report, not the talk itself.

- Treated the interface as part of the game's world rather than a layer on top, and
  looked for ideas only that game could have.
- Supports: bring the world onto the paper, "which detail could only be Isaac's?"

### Katsura Hashino, director, Persona and Metaphor
[Interview with The Verge, reported by PC Gamer](https://www.pcgamer.com/games/rpg/persona-series-director-says-atluss-flashy-menus-are-actually-really-annoying-to-design). Full report, not the original.

- Each menu has its own design, and early Persona 5 menus could not be read until they
  were reworked.
- Supports: share the thread and not the layout, and always check it can be read.

### Steve Swink, game designer
[Game Feel: The Secret Ingredient](https://www.gamedeveloper.com/design/game-feel-the-secret-ingredient), 2007. Part.

- Feel comes from input, fast response, surroundings, polish that suggests weight, and a
  metaphor that sets expectations. Work on it from the start, not at the end.
- Supports: react on press, give objects weight, test the mechanic early.

## Visitors

### Hacker News on Bruno Simon's portfolio
[Thread 46206531](https://news.ycombinator.com/item?id=46206531), December 2025. Most
comments read, some cut short. These are anonymous visitors, not design experts.

- Many loved it. The repeated complaints: not knowing how to drive at first, a long load
  with no sign of progress, stutter on phones, the iOS long-press menu appearing while
  steering, and too much work to find basic facts.
- Supports: the toy is never the only way in, loading progress, turning off long-press
  on draggable things, the 20-second check.

### Hacker News on sites that look generated
Four single comments, seen through the comment search:
[amanzi](https://news.ycombinator.com/item?id=49267966),
[stared](https://news.ycombinator.com/item?id=47875497),
[petterroea](https://news.ycombinator.com/item?id=48619614),
[kelvinjps10](https://news.ycombinator.com/item?id=47559803).

- Named tells: many cards with hover effects, icons in boxes, needless loading
  animations, AI artwork that lowers trust in the rest of the site. One preferred a
  rougher page that felt human to a sleek one like every other.
- Supports: no generated images, only usable things react to hover. This is opinion
  from a few people, not a measurement.

## Other design skills

### ryanthedev/design-for-ai
[Repository](https://github.com/ryanthedev/design-for-ai), commit `37d7ae6`. README says
MIT. Read most of `ai-tells.md`, `motion.md`, `design-dna.md` and the review agent. Did
not read all 17,000 lines and did not run any of its scripts.

Useful, and used in a changed form:

- Write the direction down before building, tied to two specific references.
- One signature move done well beats several gimmicks.
- Lists of AI tells go stale, and avoiding them all the same way becomes a new tell.
- Judge screenshots, not code.

Rejected:

- The four-stage process, dealt palettes and layouts, and brand archetypes. They exist to
  find a style for a project that has none. Isaac has already chosen his.
- Its general lists (avoid Inter, purple gradients, card grids). Already covered by
  `frontend-design`, and not this site's problem.
- Its ban on all bounce and its "animation must carry information" test. Too strict for a
  playful site. Its suggested staggered fade-and-rise entrance is itself a known tell.

### anthropics frontend-design
Already in the repo. Full. Kept as the general base. Its warning about cream backgrounds
is overruled here because Isaac picked the paper.

## My own judgment, not from a source

- Giving each page its place's color. It comes from comparing screenshots: a vivid globe
  next to nearly colorless pages. The hex values are base colors read from
  `sickEarthFile3.glb`, before lighting.
- "Two pages may not share a mechanic", and turning career into a place you move through.
- The tells table, which describes what is on this site now.
- Contrast figures, calculated against `#faf9ef`.

## Replace or extend

**Replace `isaac-design`.** The draft uses the same name, so installing it means swapping
one file, and `AGENTS.md` keeps pointing at the right place. The current version tells
Claude to read `DESIGN_DIRECTION.md` first, which that file itself says is superseded,
and it has few concrete rules. Its Blender and checking advice is condensed at the end
of the draft. Keep `frontend-design` as the general base. There is also an identical old
copy in `docs/redesign/isaac-design/`; update or delete it at the same time.

## Conflicts for Isaac to settle

1. **Career content.** `AGENTS.md` fixes the last stop as robotics and climate, and says
   Northwestern mentions only the ETH semester. The page also lists Lumentum, Relativity,
   PrizeSole and Intel. Isaac's latest message gives Northwestern, Meta, the climate
   conference, Foxglove, then work driven by sustainability and social good. He did not
   say whether the other four go.
2. **Inspect mode.** `AGENTS.md` describes flying to a place, inspecting it and showing
   Open. Isaac now says inspect feels too complex. The draft says no inspect step.
3. **Take flight and the drawn Earth.** `AGENTS.md` says keep Take flight off-center. He
   now calls it awkward and misses the earlier Earth. Which Earth he means needs asking.
4. **Paper on the globe.** `AGENTS.md` rules out paper controls over the globe, while he
   wants more coherence. The draft resolves this by moving color and objects one way,
   from globe to pages.
5. **Middle dots.** `AGENTS.md` quotes the "Saratoga · about me" links, which
   `frontend-design` lists as a tell. The draft suggests replacing them.
6. **Career's form.** `HANDOFF.md` specifies the knotted cord. He now dislikes that page,
   so the draft drops the cord.
