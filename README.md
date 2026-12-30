# Designpedia

A small interactive design encyclopedia. The current edition documents calendar heatmaps, segmented timelines, streaks, tabs, progressive disclosure, layouts, comics techniques, and more, with working demonstrations, representative Hugeicons, original explanations, and numbered citation pills.

## Run locally

Install Node.js 22 or newer, then run:

```sh
npm start
```

Open http://127.0.0.1:4173. No dependency installation or build step is required. To check content integrity and JavaScript syntax, run `npm test`.

For the browser interaction suite, run `npm ci`, then `npm run test:browser`. The suite uses an installed Google Chrome browser and checks desktop and phone layouts. Set `DESIGNPEDIA_TEST_URL` to test a deployed copy instead of the local files. Screenshots are written to the ignored `test-results/` directory.

## Publish with GitHub Pages

This repository is a buildless static website. In **Settings → Pages**, select **Deploy from a branch**, then **main / (root)**. All asset paths are relative and article routes use URL hashes, so project subpaths work without rewrite rules. The `.nojekyll` file prevents an unnecessary Jekyll build.

## Where things live

- `content.js`: articles, numbered references, pattern glyphs, independent calendar options, a deterministic illustrative year, and shared streak calculations.
- `app.js`: navigation, search, browser-local bookmarks, article rendering, tabs and disclosure demos.
- `calendar.js` and `calendar.css`: a compact calendar playground with independent shape (dots/squares/rounded), encoding (completion/intensity/size), and layout (month/annual/quarter) controls. Additional settings change the quarter, palette, week start, and cell size. Streak highlighting is an independent overlay.
- `streaks.js` and `patterns.css`: the streak demonstration, pattern glyphs, and numbered citation pills.
- `timeline.js` and `timeline.css`: continuous bars, separated blocks, and milestone tracks with activity labels inside the bars and phase headings above. Widths always follow duration; sizing, subdivision, and completion-on/off controls are removed. Course content is invented; no original attachment is published.
  The completion-unit control switches between Activities (toggle one portion) and Whole phases (toggle all portions of Foundations, Guided practice, or Reflection together). A partially completed phase becomes fully complete on activation; a full phase clears on the next activation. Both modes share the same progress. Arrow keys inspect without editing. Mandatory activities have a red Hugeicons asterisk, optional activities have hatching; a legend, accessible labels, and the data table explain those meanings. Overall and mandatory hours are reported separately.
- `icons.js`: the selected, locally bundled Hugeicons. Regenerate with `npm run icons` after changing `scripts/generate-icons.cjs`.
- `styles.css`: responsive layouts, tokens, and demo styles.
- `scripts/serve.mjs`: dependency-free local preview server, bound to loopback only.
- `tests/content.test.cjs`: meaningful dataset and article-link integrity checks.

## Adding an article

Add an entry to the `articles` array in `content.js`, with a unique slug, category, description, definition, sections, related slugs, and source links. Add a demo renderer in `app.js` if it needs an interactive example. Validate related links with `npm test`.

## Page notices and dates

A page that is not finished can carry a notice under its title. Notices live in one list, `notices` in `page-status.js`:

```js
'personas': ['stub', 'Has one example and one source. It needs steps for making a persona.'],
```

The first value is `stub`, `cleanup`, `progress` (someone is working on it now), or `recheck` (facts that may be out of date). The second tells readers what is missing. When the page is finished, delete the line: a page without a notice counts as finished. Pages with a notice get a label on their card and are listed at `#/needs-work`.

The “Updated” date on each page comes from Git history. Run `npm run dates` before committing a content change; it rewrites `page-dates.js`. The date changes when the page’s own text, sources, or example change. Tags, related links, styling, and code shared by several examples do not count. A page that is not in the file shows no date. If two branches both changed `page-dates.js`, merge them and run the command again.

## Behaviour and scope

- No accounts, analytics, database, or server-side code.
- Saved patterns use `localStorage` in the visitor’s browser. Calendar changes are in memory only and reset on refresh.
- Search covers the current collection, including aliases such as “habit tracker”.
- Calendar cells support keyboard navigation and have date/value labels; the data is also available as a table.
- Tab demos support automatic and manual keyboard activation; disclosure uses native HTML `details`/`summary`.
- This is a website, not a MediaWiki installation. It does not automatically import Fandom content, revisions, templates, or files.
- Source code and content are separated to make a later authoring system possible. Shared accounts, moderation, and online editing are future work.

## Models of people

`people-content.js` holds 30 ideas from psychology, ergonomics, sociology, anthropology, and intercultural studies, a map that sorts them by the problem you noticed, and three reading pages. They are Glossary entries in four topics: Psychology, Ergonomics, People & society, and Culture. Demos and card sketches are in `people-demos.js`, with styles in `people.css`. To add an idea, call `entry()`, add its slug to a band in `DesignpediaPeople`, and draw a demo and a sketch. Drawings are original, example data is invented unless a source is named, and explanations are in our own words.

## Attribution

Article references are linked in the interface. Explanations and illustrative demos were prepared for Designpedia; there are no personal records, and no imported third-party screenshots except the credited website previews in Design worth studying and two game recordings, in Trace-and-time mini game and Lockpicking mini game (see `MEDIA_CREDITS.md`). The private design references consulted during development are not included in this repository.

The interface uses a small subset of Hugeicons free Stroke Rounded icons, distributed under the MIT license; see `THIRD_PARTY_NOTICES.md`.

No general open-source or content license is assigned yet. The repository owner can choose separate licenses for code and editorial content later.

Citation pills & reference lists (`citations.js`, `citations.css`) compares three marker styles, responsive column-major reference layouts, and explicit access-date states. Citation jumps move focus to their source entry; return links remember the actual originating marker, including repeated citations. Mixed verification states are labelled as illustrative. The entry credits the supplied Figma design and links W3C guidance.

The library now has Patterns, Methods & techniques, and Processes collections. `methods-content.js` adds eleven sourced entries; `methods.js` and `methods.css` provide worked-example explorers, an editable conditional projection, and an impact–uncertainty map. Concepts such as assumptions and hypotheses have explicit entry types. New articles retain the existing article URLs and support search, bookmarks, related entries, and numbered citations. `tests/methods-browser.mjs` covers the new interactions and narrow layouts.

Glossary entries use `concepts.js` and `concepts.css` for static explanatory diagrams rather than compulsory demos. Assumptions and Hypotheses are concepts; Assumption mapping remains a technique with its matrix. Psychology connections cite the APA Dictionary and NN/g, while the reasoning diagram is explicitly an original explanatory model.

Topic pages group techniques before glossary concepts. The shared reasoning diagram links Assumptions, Hypotheses, Validation, and Iterative design. Relevant entries include annotated recommended readings. `previews.js` renders original miniature diagrams of the method artefacts in collection cards.

`futures-content.js` and `futures.js` add the Futures cone, Futures wheel (also called Consequence wheel), and Futures triangle. These topics were discovered in the owner’s Notion; public explanations and readings are independently sourced rather than copied from private notes. `readings-content.js` creates eight dedicated reading pages and resolves recommendations to local pages. Glossary previews use licensed local photographs (see `PHOTO_CREDITS.md`), with credits on the entry pages. Assumptions includes a comparison Venn diagram whose overlap represents shared characteristics, not interchangeable evidence status.

Reading cards and pages use authentic publisher covers, publication artwork, or PDF figures, with source captions. `media.js` adds a film example to Iterative design using Movieclips’ A New Tail and Learning to Fly excerpts from How to Train Your Dragon (2010). The player loads only after a deliberate click; each excerpt retains a direct original link. Browser tests verify selection and embed navigation using an intercepted player, rather than claiming to test YouTube playback.

`patterns-content.js` holds nine pattern entries (icon recipe, faded text preview, countdown chips, overlapping portraits, breadcrumbs, layout types, comic & manga page layouts, panel transitions, and balloons, captions & sound effects) and the Icon library resource. Their demos are in `pattern-demos.js`, `layout-demos.js`, and `icon-library.js`, with styles in `pattern-demos.css`. To add a similar entry, use `kind:'pattern'`, register a demo under the same slug on `DesignpediaPatternDemos.demos`, and add a sketch for its card. All artwork in these demos is original. `tests/patterns-browser.mjs` covers the interactions and narrow layouts.

`visual-styles-content.js`, `visual-styles-demos.js`, and `visual-styles.css` add Icon types, Illustration styles, and Game icon conventions. The camera and lighthouse pictures in `assets/icon-types/` and `assets/illustration-styles/` are original: `scripts/draw-style-examples.cjs` draws the vectors and `scripts/render-style-examples.py` renders the 3D versions with Blender. The two pictures in `assets/game-icons/` were made with ChatGPT for the owner’s Wishkeeper project and are labelled as AI-made on the page. `tests/visual-styles-browser.mjs` covers the interactions and checks that no picture covers another on the map.

`comics-content.js` adds eleven entries drawn from a full reading of Scott McCloud’s *Understanding Comics* (1993), and a reading page with a chapter guide. Citations give page numbers from the HarperPerennial paperback. Explanations are in our own words, the demos in `comics-demos.js` are original drawings, and no page, panel, or cover from the book is included. The reading page uses `assets/readings/understanding-comics.svg`, an original illustration labelled as such. `tests/comics-browser.mjs` covers the interactions and narrow layouts.

`pattern-geometry-content.js`, `pattern-geometry-demos.js`, and `pattern-geometry.css` add eleven entries on pattern, perspective, and proportion, and a reading page for *Designa* (Wooden Books, 2014). Citations give the printed page numbers. The drawings are computed in the browser and are original; no page or picture from the book is included. Claims in the book that other sources dispute, mostly about the golden section, are marked as such. The reading page uses `assets/readings/designa.svg`, an original illustration written by `node scripts/draw-designa-cover.mjs`. `tests/pattern-geometry-browser.mjs` covers the interactions and narrow layouts.

The Icon library compares ten icons from eight open libraries. `icon-sets.js` and `ICON_SET_LICENSES.md` are generated with `npm run icon-sets`, which downloads pinned packages to a temporary folder. Noun Project and Remix Icon are linked, not reproduced. To show your own icons, grouped by project, add them to `my-icons.js`; the shelf appears once the list has an entry.

The Resources collection also holds a gallery, Design worth studying, and three filterable reference lists: Design awards, Design schools & courses, and Assets & mockups. Their entries live in `collections-data.js`, one line each, with the page where the details were checked. `collections-content.js` has the articles, and `collections.js` and `collections.css` render them. Design worth studying is a gallery of the site owner’s own picks. To add one, put `<id>.jpg` (16:10) in `assets/inspiration/`, plus `<id>.mp4` if it should move, copy a line in the `inspiration` list, and add a row to `MEDIA_CREDITS.md`. The caption links to `url`, so use the page where the design was found. `shows` links a design to the entries it demonstrates, which then list it under Good examples. Each award needs a `brief` (place, cost, dates) and a drawing in `covers.js`; those are original art, not award logos or winners’ work. Fees, licences and programmes change, so update the checked date in `collections.js` and `collections-content.js` when you recheck them.

`experiments-content.js`, `experiments.js`, and `experiments.css` add the Experiments topic: 44 experiments and 15 process tools summarised in original words from Bland & Osterwalder, *Testing Business Ideas* (2020), with page citations. Each experiment has an editable test card with an invented example, and “Choosing an experiment” filters them by question, time, and evidence. Time bands and kinds of evidence are Designpedia’s simplification. The book’s text, templates, rating tables, and illustrations are not reproduced; the card drawings are original.

`wiki-patterns-content.js` holds nine entries based on templates Dora built for the Jaadugar wiki: traceable relationship chart, provenance chain, interactive story map, appearances grid, coverage bar, script swap, derivation chain, inline spoiler, and sparse date timeline. Their demos are in `wiki-demos.js`, with styles in `wiki-demos.css`; they share one invented story and use original artwork only. Typed source pills with previews extend the existing citation pills entry in `citations.js`. `tests/wiki-browser.mjs` covers the interactions and narrow layouts.

`playbook-content.js` and `playbook-more-content.js` add thirty design thinking entries from Lewrick, Link & Leifer, *The Design Thinking Playbook* (2018), and `reflective-content.js` adds eight from Donald A. Schön, *The Reflective Practitioner* (1983), under the topic Reflective practice. Both add a reading page. Explanations are in our own words with page citations; no text, template, drawing, or cover from the books is included. The demos in `playbook-demos.js` and `reflective-demos.js` share one invented cast and their drawings through `scene-art.js`, with styles in `scene-demos.css`. `tests/scenes-browser.mjs` covers the interactions and narrow layouts.

`technique-links.js` records how techniques connect: which one can lead to another, and what it contributes. `technique-map.js` and `technique-map.css` turn those links into “Where it fits” on each connected entry and the experiment map on “Experiment map & sequences”. The experiment links are a selection of the book’s pairings with reasons in our own words. To connect other techniques, add links with `DesignpediaTechniqueLinks.add()`; the chain then appears on both entries.

`reading-coverage.js` lists the documented techniques and concepts on every reading page. Entries that cite or recommend a reading are found automatically. For ideas a source names but our entry does not cite, add them to `covers` after checking the source.

Before adding an entry, search for its idea and other names first, and extend the existing entry if there is one. When two entries are combined, add the old slug to `moved` in `app.js` so that links and bookmarks still work. `npm test` fails when two entries share a title.

`games-content.js`, `games-demos.js` and `games.css` hold the Game design entries Trace-and-time mini game, Lockpicking mini game, Mini games, and Types of gameplay. To add a mini game, add one to `games` in `games-demos.js` with a `play(stage,done)` function and a drawing in `skillArt`. To add a gameplay type, add a row to `types`. All playable art is original. `tests/games-browser.mjs` plays every game to the end.
