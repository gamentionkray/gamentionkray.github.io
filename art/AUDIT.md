# Artwork audit

Every theme was opened at 1440 and 390 pixels wide, scrolled from top to bottom, and photographed again in its toggled states (night, open, pressed, negative and so on). To repeat it: `node tools/art/shoot.mjs [theme]`.

**How to read the tables.** Each row is one kind of element; ×7 means there are seven of them. Score 1 is a placeholder and 5 is already excellent. In the last column, "To do" becomes "Done" with the file name when the work lands, and "No change" means it stays as it is. "Pictures" is how many finished pictures the row needs and their size; a painted or combined row without a number shares a picture with a row near it. All CSS lives in `assets/css/themes/<theme>.css`.

**Decisions.** Keep: already right. Refine: improve the SVG or CSS. Paint: replace with a Nano Banana 3 picture. Combine: a painted base with live SVG, CSS or canvas on top. Remove: adds nothing.

## Totals

| Group | Themes | Rows | Single elements | Keep | Refine | Paint | Combine | Remove | Pictures | Estimated cost |
|---|---|---|---|---|---|---|---|---|---|---|
| Pilot | 1 | 52 | 151 | 12 | 11 | 20 | 9 | 0 | 56 | $10.62 |
| Group A | 18 | 264 | 1191 | 55 | 64 | 115 | 30 | 0 | 175 | $34.50 |
| Group B | 16 | 191 | 877 | 51 | 58 | 59 | 23 | 0 | 126 | $23.07 |
| Group C | 15 | 87 | 348 | 55 | 24 | 5 | 3 | 0 | 13 | $2.31 |
| Shared pieces | 1 | 10 | 75 | 2 | 7 | 1 | 0 | 0 | 1 | $0.19 |
| Total | 51 | 604 | 2642 | 175 | 164 | 200 | 65 | 0 | 371 | $70.68 |

Cost per finished picture allows for two 1K tests, 1.3 final versions, and $0.0163 of input and thinking on each request (measured on the first real picture). Official prices on 22 December 2026: 1K $0.0336, 2K $0.0504, 4K $0.113.

## Pilot

### Costa Krishna (`punenights`)

Markup: `scripts/worlds/pune.mjs`. Style: `art/costa/STYLE.md`. Replaced Pune Nights on 22 December 2026 because Krishna found it too much Pune and too little of an open-world game coast. The page address stays the same.

| Element | Where it is defined | How it is made now | Status |
|---|---|---|---|
| Opening shot | `.cover.key` | Three painted layers: street, me with the car, palm leaves. A second painting for night | Done, `assets/art/costa` |
| Living city | `.living` | One scene in four kinds of light, plus a depth map | Done, `assets/art/costa` |
| Places I have worked | `.reel` | Five film scenes with depth maps, joined into one camera flight | Done, `assets/art/costa` |
| Missions | `#projects` | Painted map with live streets, seven icons, one picture per project | Done, `assets/art/costa` |
| Free roam | `#drive` | Painted car, traffic, trees, buildings, skies and ground | Done, `assets/art/costa` |
| Loadout, radio, trophies, phone | `#skills`, `.fm`, `#education`, `.call` | Painted objects and backgrounds | Done, `assets/art/costa` |

## Text contrast

Measured on 22 December 2026 from the real pixels behind the text, on all 50 pages at 1440 and 390 px wide, in the opening state. Real failures were fixed. Remaining reports are Film Grain's hidden heading, cards off the side of the phone board in Kanban, and Maximalist's large outlined headings, which carry a dark or pink shadow edge.

## Group A

### Spatial (`spatial`)
Batch one, 22 December 2026: painted and wired in. Files: `assets/art/spatial`. Style: `art/spatial/STYLE.md`. Rows marked "No change" were looked at again and left as they are.


Markup: `scripts/worlds/wonders.mjs`. Average score 3.3. 6 pictures, about $1.53.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Evening sky | `.env.dusk .stars` | CSS gradients | 3 | Good mood, no clouds or light | Paint | 1 at 4K | Done |
| Hills ×3 | `.hills.h1 .hills.h2 .hills.h3` | SVG | 2 | Flat grey shapes | Paint | 3 at 4K | Done |
| Lake | `.lake` | CSS stripes | 2 | Stripes instead of reflections | Paint | 1 at 4K | Done |
| Window glass ×6 | `.glass` | CSS blur | 4 | Convincing; add edge light | Refine |  | Done |
| Window grab bar ×6 | `.grab i` | CSS | 4 | Right | Keep |  | No change |
| Portrait circle | `.hello .portrait` | Photo | 4 | Natural | Keep |  | No change |
| Project icons ×7 | `.app b` | CSS circle with a letter | 2 | Letters; need layered depth | Paint | 1 at 2K | Done |
| Dock icons ×6 | `.tabs-s svg` | SVG lines | 3 | Uneven detail between icons | Refine |  | No change |
| Dock, slider, tidy button ×3 | `.dock .dial-s .tidy` | CSS | 4 | Clean; on phones the Themes button covers the last icon | Refine |  | Done |
| Close button | `.shut` | Character | 3 | Swap for a drawn cross | Refine |  | Done |
| Skill panels ×7 | `.skill-group` | CSS | 4 | Calm | Keep |  | No change |
| Buttons and links ×4 | `.resume .footer-links` | CSS | 4 | Good | Keep |  | No change |

### Ukiyo-e (`ukiyoe`)
Batch one, 22 December 2026: painted and wired in. Files: `assets/art/ukiyoe`. Style: `art/ukiyoe/STYLE.md`. Rows marked "No change" were looked at again and left as they are.


Markup: `scripts/worlds/play.mjs`. Average score 2.9. 14 pictures, about $2.61.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Wave and mountain print | `.print waves()` | SVG | 3 | Good composition, but one repeated wave and no grain | Paint | 1 at 4K | Done |
| Rising sun | `.print circle` | SVG | 3 | No colour bleed at the edge | Paint |  | Done |
| Print border | `header` | CSS shadow | 3 | Needs a margin with real paper | Refine |  | Done |
| Title strip | `.cart` | CSS | 3 | Plain box | Combine | 1 at 1K | Done |
| KT seal | `.seal` | CSS | 3 | Too clean for a carved seal | Refine |  | Done |
| Petals ×16 | `.petals i` | CSS | 3 | Ovals; need petal shape | Refine |  | Done |
| Paper background | `body` | SVG noise | 3 | Stripes look mechanical | Paint | 1 at 1K | Done |
| Project views ×7 | `.panel svg scenes` | SVG | 2 | Seven sparse sketches, unrelated to the projects | Paint | 7 at 2K | Done |
| Scroll border pattern | `.collection border-image` | CSS | 3 | Fine, slightly thin | Refine |  | No change |
| Portrait print | `.self .portrait` | Photo in a frame | 2 | A plain photo in a print theme | Paint | 1 at 2K | Done |
| Hanging scrolls and rods ×5 | `.scroll::before .scroll::after` | CSS | 2 | Striped bars; needs brocade | Combine | 2 at 1K | Done |
| Scroll rail | `.kake` | CSS | 3 | Fine | Refine |  | No change |
| Skill seals ×48 | `.seals li` | CSS | 3 | Good idea; edges too perfect | Refine |  | Done |
| Fans ×2 | `.fan` | CSS cones | 2 | Ribs look like a chart | Paint | 1 at 2K | Done |
| Certificate roll | `.roll` | CSS | 3 | Needs wooden ends | Refine |  | Done |
| Footer waves | `footer` | CSS | 4 | Authentic pattern | Keep |  | No change |
| Wind button | `.world-nav button` | CSS | 4 | Clear | Keep |  | No change |

### Cyberpunk (`cyberpunk`)
Batch one, 22 December 2026: painted and wired in. Files: `assets/art/cyberpunk`. Style: `art/cyberpunk/STYLE.md`. Rows marked "No change" were looked at again and left as they are.


Markup: `scripts/worlds/light.mjs`. Average score 2.8. 6 pictures, about $1.34.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| City skyline ×2 | `.city .far .near` | SVG rectangles | 1 | Boxes and dots; reads as confetti | Paint | 3 at 4K | Done |
| Sky glow | `header` | CSS | 3 | Fine under a painting | Refine |  | Done |
| Rain | none yet | Missing | 1 | Brief asks for rain | Combine |  | Done |
| Portrait | `figure .portrait` | Photo with tint | 3 | White background fights the night | Paint | 1 at 2K | Done |
| Portrait frame ×2 | `figure::before figure::after` | CSS | 3 | One thin line | Refine |  | Done |
| Glitch name | `h1::before h1::after` | CSS | 4 | Strong | Keep |  | No change |
| Heading bars ×6 | `h2::after` | CSS | 4 | Good rhythm | Keep |  | No change |
| Project tabs ×7 | `.selector button` | CSS | 3 | No project marks | Combine | 1 at 2K | Done |
| Project panel edge | `.project-reader` | CSS clip | 3 | Good cut; add edge light | Refine |  | Done |
| Career hexagons ×5 | `.hub .hub::before` | CSS clip | 3 | Empty; sharpen and add nodes | Refine |  | Done |
| Career line ×6 | `.net::before .node::after` | CSS | 3 | Dashes are fine | Keep |  | No change |
| Career panels ×5 | `.data` | CSS | 3 | Flat | Refine |  | Done |
| Skill hexagons ×48 | `.hexes li .hexes span` | CSS clip | 3 | Text wraps poorly; keep live | Refine |  | No change |
| Skill group icons ×7 | `.cluster h3` | Missing | 1 | Labels only | Refine |  | Done |
| Access cards ×3 | `.acard` | CSS | 2 | Flat boxes | Combine | 1 at 1K | Done |
| Card chips ×2 | `.acard i` | CSS | 2 | Yellow squares | Refine |  | Done |
| Three signal colours ×3 | `.signal-cyan .signal-magenta .signal-yellow` | CSS variables | 4 | Must keep working over the new art | Keep |  | No change |
| Buttons ×4 | `.brand .resume .email .visit` | CSS clip | 4 | Right | Keep |  | No change |

### Neon Noir (`neonnoir`)
Batch one, 22 December 2026: painted and wired in. Files: `assets/art/neonnoir`. Style: `art/neonnoir/STYLE.md`. Rows marked "No change" were looked at again and left as they are.


Markup: `scripts/worlds/light.mjs`. Average score 2.4. 9 pictures, about $1.98.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| City behind the rain ×2 | `.city .far .near` | SVG rectangles | 1 | Boxes with dots | Paint | 2 at 4K | Done |
| Wet street | `.street` | SVG rectangle | 1 | No reflections, the heart of the style | Paint | 1 at 4K | Done |
| Rain | `.rain` | CSS | 3 | Good; needs two depths | Refine |  | Done |
| Portrait and blinds | `.figure .figure::after` | Photo with stripes | 3 | Great idea; stripes hide the eyes | Combine | 1 at 2K | Done |
| Neon name ×2 | `.n1 .n2` | CSS glow | 4 | Convincing | Keep |  | No change |
| Neon tube brackets and wires | `.sign` | Missing | 2 | Letters float | Refine |  | No change |
| Open late sign | `.open` | CSS | 3 | Needs a metal frame and hooks | Combine | 1 at 1K | Done |
| Case folder | `.project-reader` | CSS gradient | 2 | Flat brown box | Paint | 1 at 2K | Done |
| Folder tabs ×7 | `.selector button` | CSS | 3 | No paper edge | Refine |  | Done |
| Desk objects | `.cases` | Missing | 1 | Empty dark space around the file | Paint | 1 at 2K | Done |
| Project evidence marks ×7 | `.cases` | Missing | 1 | No picture for any project | Paint | 1 at 2K | Done |
| Career rows ×5 | `.job` | CSS | 3 | Fine | Keep |  | No change |
| Skill frames ×7 | `.skill-group` | CSS | 3 | Need tube ends | Refine |  | Done |
| Lights-on version | `body.noir-light` | CSS | 2 | Hero barely changes when lights go on | Paint | 1 at 4K | Done |
| Buttons ×2 | `.world-nav button .resume` | CSS | 4 | Good | Keep |  | No change |

### Underwater (`underwater`)
Batch two, 22 December 2026: painted and wired in. Files: `assets/art/underwater`. Style: `art/underwater/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/places.mjs`. Average score 2.4. 10 pictures, about $1.92.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Water from surface to deep | `body` | CSS gradient | 3 | Right idea, no life | Paint | 3 at 2K | Done |
| Light rays | `.rays` | CSS | 3 | Hard edges | Paint | 1 at 2K | Done |
| Surface waves | `.surf` | SVG | 2 | Even bumps | Refine |  | Done |
| Fish ×5 | `.fish` | SVG | 1 | One shape in five colours; one swims over the text | Paint | 1 at 2K | Done |
| Bubbles ×18 | `.bubbles i` | CSS | 3 | Nice; vary the highlights | Refine |  | Done |
| Dive slider and marker | `.dive` | CSS | 3 | Plain dot | Combine | 1 at 1K | Done |
| Dive line | `.line` | CSS | 3 | Make it a rope | Refine |  | Done |
| Portholes ×7 | `.port` | CSS ring with a letter | 2 | Letters; should show each project | Combine | 2 at 2K | Done |
| Project panels ×7 | `.work` | CSS | 3 | Readable | Keep |  | No change |
| Coral and sea bed | `.bed` | SVG | 1 | One brown curve | Paint | 1 at 4K | Done |
| Plants ×10 | `.kelp` | SVG | 1 | Zigzag lines | Paint | 1 at 2K | Done |
| Career and kit panels ×12 | `.job .skill-group` | CSS | 4 | Calm | Keep |  | No change |

### Desert (`desert`)
Batch two, 22 December 2026: painted and wired in. Files: `assets/art/desert`. Style: `art/desert/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/places.mjs`. Average score 2.4. 11 pictures, about $2.25.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Sky for four times of day ×4 | `.sky` | CSS gradient | 4 | Live colour change works well | Combine | 1 at 4K | Done |
| Dunes ×3 | `.dunes .d1 .d2 .d3` | SVG | 2 | Flat hills with no sand | Paint | 3 at 4K | Done |
| Tents ×2 | `.tn .tl .tp` | SVG | 2 | Triangles | Paint | 1 at 1K | Done |
| Camels | none yet | Missing | 1 | No life in the scene | Paint | 1 at 1K | Done |
| Cacti ×3 | `.ca` | SVG | 2 | Wrong plant for a camel caravan; use palms and scrub | Paint | 1 at 1K | Done |
| Campfire | none yet | Missing | 1 | Night has no warm light | Paint | 1 at 1K | Done |
| Sun and moon | `.sun` | CSS | 3 | Sits on the name at midday | Refine |  | Done |
| Stars ×60 | `.starf i` | CSS | 4 | Good | Keep |  | No change |
| Time slider | `.dial input` | CSS | 4 | Clear | Keep |  | No change |
| Section edges ×2 | `.career` | CSS clip | 2 | Jagged polygon | Refine |  | Done |
| Project tents (cards) ×7 | `.works .work` | CSS | 3 | Rounded corner only; no picture | Combine | 1 at 2K | Done |
| Road and markers ×9 | `.job::before .job::after` | CSS dots | 2 | Dots; make cairns | Combine | 1 at 1K | Done |
| Saddlebag icons ×7 | `.skill-group` | Missing | 2 | Text only | Paint | 1 at 1K | Done |
| Phone framing | `.dunes` | CSS crop | 2 | Tents are cut off on phones | Refine |  | Done |

### Cosmic (`cosmic`)
Batch two, 22 December 2026: painted and wired in. Files: `assets/art/cosmic`. Style: `art/cosmic/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/light.mjs`. Average score 3.0. 7 pictures, about $1.45.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Star field | `.sky` | SVG | 3 | Even dots | Combine | 1 at 4K | Done |
| Nebula | `body` | CSS gradients | 2 | Three blurry blobs | Paint | 1 at 4K | Done |
| Planets ×7 | `.planet i` | CSS spheres | 3 | Good light; little surface detail | Paint | 2 at 2K | Done |
| Rings ×2 | `.planet i::after` | CSS line | 2 | A thin loop | Paint |  | Done |
| Sun | `.sun` | CSS | 2 | Orange ball | Paint | 1 at 2K | Done |
| Orbits | `.orbits` | SVG | 4 | Fine lines, live | Keep |  | No change |
| Constellation line | `.lines` | SVG | 4 | Works | Keep |  | No change |
| Constellation figures ×7 | `.skills svg` | SVG | 2 | Random zigzags with no figure | Combine | 1 at 2K | Done |
| Mission markers ×5 | `.job::before` | CSS | 3 | Small spheres | Combine | 1 at 1K | Done |
| Project panel | `.project-reader` | CSS | 3 | Fine | Keep |  | No change |
| Name | `h1` | CSS gradient | 4 | Good | Keep |  | No change |
| Career line and nav button ×2 | `.jobs::before .world-nav button` | CSS | 4 | Fine | Keep |  | No change |

### Library (`library`)
Batch two, 22 December 2026: painted and wired in. Files: `assets/art/library`. Style: `art/library/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/places.mjs`. Average score 2.4. 10 pictures, about $1.96.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Room and walls | `body` | CSS gradient | 2 | Green void; no room | Paint | 1 at 4K | Done |
| Bookcase | `.case .shelf` | CSS | 2 | Brown border | Paint | 1 at 4K | Done |
| Project books ×7 | `.library-book` | CSS gradient | 3 | Good; needs leather and worn gold | Paint | 1 at 2K | Done |
| Book pulled out | `.library-book[aria-pressed]` | CSS outline | 3 | White outline breaks the mood | Refine |  | Done |
| Small books ×22 | `.shelf.low i` | CSS | 2 | Coloured bars | Paint | 1 at 2K | Done |
| Side books ×2 | `.filler` | CSS | 2 | Slivers | Paint |  | Done |
| Lamp | `.lamp` | CSS | 1 | Green pill on a stick | Paint | 1 at 1K | Done |
| Ladder | none yet | Missing | 1 | Asked for in the brief | Paint | 1 at 1K | Done |
| Open book | `.bookopen` | CSS | 3 | Paper has no fibre or stack edge | Paint | 1 at 2K | Done |
| Portrait frame | `.portrait-frame` | CSS | 3 | Smooth gold tube | Paint | 1 at 2K | Done |
| Nav bar wood | `.world-nav` | CSS stripes | 3 | Mechanical grain | Paint | 1 at 1K | Done |
| Search field | `.library-search input` | CSS | 3 | Fine; add a brass edge | Refine |  | Done |
| Career book covers ×5 | `.job` | CSS | 2 | Paper card with a coloured strip | Combine | 1 at 2K | Done |
| Index cards ×7 | `.skill-group` | CSS | 3 | Good lines; needs a punch hole and wear | Refine |  | Done |

### Atlas (`atlas`)
Batch two, 22 December 2026: painted and wired in. Files: `assets/art/atlas`. Style: `art/atlas/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/places.mjs`. Average score 2.8. 11 pictures, about $2.02.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Sea | `.chart` | Flat fill | 2 | No engraving or age | Paint | 1 at 4K | Done |
| Grid lines | `.grat` | SVG | 4 | Accurate | Keep |  | No change |
| Islands ×5 | `.land isle()` | SVG | 2 | Five similar blobs | Paint | 5 at 1K | Done |
| Shore lines ×5 | `.shore` | SVG | 4 | Lovely period detail | Keep |  | No change |
| Hills on islands | `.hills` | SVG | 2 | Same sign everywhere | Paint |  | Done |
| Sea creatures, ships ×4 | none yet | Missing | 1 | Empty ocean | Paint | 1 at 2K | Done |
| Route | `.route` | SVG | 4 | Must stay aligned | Keep |  | No change |
| Compass | `.rose` | SVG | 4 | Crisp; add engraving lines | Refine |  | Done |
| Map stops ×5 | `.map-stop i` | CSS | 3 | Plain rings | Refine |  | Done |
| Title panel | `.cartouche` | CSS | 2 | A box; needs a scrolled frame | Paint | 1 at 2K | Done |
| Parchment | `body` | Flat fill | 2 | No paper at all | Paint | 1 at 2K | Done |
| Ship's log | `.logbook` | CSS | 3 | Fine; add page wear | Refine |  | Done |
| Project pins ×7 | `.pin` | SVG | 3 | Same modern pin seven times | Combine | 1 at 2K | Done |
| Contour pattern ×7 | `.work` | CSS rings | 3 | Good; one centre only | Refine |  | Done |
| Portrait oval | `.mid .portrait` | CSS | 3 | Photo needs engraving treatment | Combine | 1 at 2K | Done |

### Weathered (`weathered`)
Batch three, 22 December 2026: painted and wired in. Files: `assets/art/weathered`. Style: `art/weathered/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/vintage.mjs`. Average score 2.4. 9 pictures, about $1.69.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Leather backing | `body` | SVG noise | 2 | Brown clouds | Paint | 1 at 2K | Done |
| Journal page | `.journal` | SVG noise and clip | 2 | Blotches hurt reading | Paint | 1 at 4K | Done |
| Torn edges ×2 | `.journal clip-path` | CSS clip | 2 | Straight jagged cuts | Paint | 1 at 2K | Done |
| Photo and corners | `.photo` | CSS | 3 | Good; needs corners | Combine | 1 at 1K | Done |
| Tape | `.tape` | CSS | 2 | Flat strip | Paint | 1 at 1K | Done |
| Tea ring ×2 | `.ring` | CSS circle | 1 | A perfect circle | Paint | 1 at 1K | Done |
| Visit stamp | `.stamp` | CSS | 4 | Live date; roughen the edge | Refine |  | Done |
| Heading rules ×6 | `h2 border-image` | SVG data | 3 | Fine hand-drawn line | Keep |  | No change |
| Project dots ×7 | `.entry::before` | CSS | 2 | Small dots | Refine |  | Done |
| Project sketches ×7 | `.entry` | Missing | 1 | No drawing beside any project | Paint | 2 at 2K | Done |
| Pinned note | `.scrap` | CSS | 3 | Needs paper and a pin | Refine |  | Done |
| Notes field | `textarea` | CSS | 4 | Works well | Keep |  | No change |
| Leaves, wax, string ×3 | none yet | Missing | 1 | No found objects | Paint | 1 at 2K | Done |
| Portrait print and stamp button ×2 | `.photo .portrait, .world-nav button` | Photo, CSS | 4 | Sepia tone is right | Keep |  | No change |

### Skeuomorphic (`skeuomorphic`)
Batch three, 22 December 2026: painted and wired in. Files: `assets/art/skeuomorphic`. Style: `art/skeuomorphic/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/bold.mjs`. Average score 3.1. 10 pictures, about $1.76.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Desk wood | `body` | CSS stripes | 2 | Repeats every plank | Paint | 1 at 2K | Done |
| Business card | `.card` | CSS | 3 | Fine; add paper grain | Refine |  | No change |
| Polaroid | `.polaroid` | CSS | 4 | Good | Refine |  | No change |
| Sticky note | `.memo` | CSS | 3 | No curl | Paint | 1 at 1K | Done |
| Push pin | `.pin` | CSS | 3 | A ball | Paint | 1 at 1K | Done |
| Mug | `.mug` | CSS | 3 | Clean but plastic | Paint | 1 at 1K | Done |
| Pencil | `.pencil` | CSS | 2 | Three stripes | Paint | 1 at 1K | Done |
| Binder leather | `.binder` | CSS | 2 | Flat red | Paint | 1 at 2K | Done |
| Binder rings ×6 | `.rings i` | CSS | 3 | Good metal | Refine |  | No change |
| Binder tabs ×7 | `.tabs-side button` | CSS | 3 | Labels too faint to read | Refine |  | Done |
| Ruled page | `.leaf .leaf::before` | CSS | 4 | Right | Keep |  | No change |
| Clipboard and clip ×2 | `.clipboard .clip` | CSS | 3 | Clip is a grey box | Paint | 1 at 2K | Done |
| Clipboard paper | `.paper` | CSS | 4 | Good | Keep |  | No change |
| Label drawer ×8 | `.skills .skill-group` | CSS | 3 | Dark plastic; make it steel | Paint | 1 at 2K | Done |
| Embossed labels ×48 | `.skills li` | CSS | 4 | Excellent | Keep |  | No change |
| Stack chips ×35 | `.stack li` | CSS | 4 | Good | Keep |  | No change |
| Gold frames ×3 | `.degree .certs` | CSS border | 2 | Banded gradient | Paint | 1 at 2K | Done |
| Airmail envelope | `footer` | CSS border | 3 | Good edge; add paper and a stamp | Combine | 1 at 1K | Done |
| Nav bar | `.world-nav` | CSS | 3 | Matches the desk | Refine |  | Done |
| Portrait in the polaroid | `.polaroid .portrait` | Photo | 4 | Natural | Keep |  | No change |
| Drawer label plates ×7 | `.skills h3` | CSS | 4 | Good | Keep |  | No change |

### RPG (`rpg`)
Batch three, 22 December 2026: painted and wired in. Files: `assets/art/rpg`. Style: `art/rpg/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/play.mjs`. Average score 2.1. 12 pictures, about $2.25.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Dark wood backdrop | `body` | CSS gradient | 2 | Brown void | Paint | 1 at 2K | Done |
| Carved frame | `.sheet` | CSS border | 2 | Smooth gold bars | Paint | 1 at 2K | Done |
| Corner gems ×2 | `.sheet::before .sheet::after` | CSS | 2 | Flat diamonds; two of four corners | Paint | 1 at 1K | Done |
| Parchment panels ×13 | `.quest .job .learning` | CSS gradient | 2 | Smooth; no burnt edge | Paint | 1 at 2K | Done |
| Painted portrait of me | `.frame .portrait` | Photo | 1 | A beach photo in a fantasy book | Paint | 1 at 4K | Done |
| Portrait arch | `.frame` | CSS | 3 | Good shape | Paint | 1 at 2K | Done |
| Quest seals ×7 | `.seal` | CSS with letters | 2 | Shiny buttons, not wax | Paint | 2 at 2K | Done |
| Quest emblems ×7 | `.quest` | Missing | 1 | No picture for any quest | Paint | 1 at 2K | Done |
| Progress bar | `.progress i` | CSS | 3 | Plain; make it a sword or vial | Combine | 1 at 1K | Done |
| Explored button | `.quest button` | CSS | 3 | Clear states | Refine |  | No change |
| Satchel items ×7 | `.skill-group` | CSS | 2 | Text in a box | Paint | 1 at 2K | Done |
| Chapter ornaments ×6 | `h2` | Missing | 1 | None | Paint | 1 at 1K | Done |
| Nav bar | `.world-nav` | CSS | 3 | Fine | Refine |  | Done |

### Dieselpunk (`dieselpunk`)
Batch three, 22 December 2026: painted and wired in. Files: `assets/art/dieselpunk`. Style: `art/dieselpunk/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/vintage.mjs`. Average score 2.6. 13 pictures, about $2.40.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Sunburst poster | `.rays` | CSS cone | 3 | Strong; no print wear | Combine | 1 at 4K | Done |
| Gears ×3 | `.gear` | SVG | 3 | Right teeth; flat black | Paint | 1 at 2K | Done |
| Name placard | `.placard` | CSS | 3 | Paper has no age | Combine | 1 at 1K | Done |
| Console plate | `.console` | CSS | 2 | Smooth gradient | Paint | 1 at 2K | Done |
| Rivets ×32 | `.console i .rv` | CSS | 3 | Fine | Refine |  | No change |
| Gauges ×2 | `.gauge` | SVG | 3 | Clean dial; needs brass and glass | Combine | 1 at 2K | Done |
| Needles ×2 | `.needle` | SVG | 4 | Must stay separate and live | Keep |  | No change |
| Engine button, stopped, pressed, running ×3 | `.lever` | CSS | 3 | Good colour; plastic shine | Paint | 3 at 1K | Done |
| Engine read-out | `output` | CSS | 4 | Good | Keep |  | No change |
| Machine plates ×7 | `.plated` | CSS | 2 | Flat grey | Paint | 1 at 2K | Done |
| Machine pictures ×7 | `.plated` | Missing | 1 | "Machines built" shows no machine | Paint | 2 at 2K | Done |
| Service log and workshop plates ×15 | `.job .skill-group .degree .certs` | CSS | 2 | Same grey box fifteen times | Combine |  | Done |
| Warm lamps | none yet | Missing | 1 | Lower page is unlit | Paint | 1 at 1K | Done |
| Wall panels | `body` | CSS | 2 | Thin lines only | Paint | 1 at 2K | Done |
| Nav bar | `.world-nav` | CSS | 3 | Fine; add a brass edge | Refine |  | Done |

### Nordic (`nordic`)
Batch three, 22 December 2026: painted and wired in. Files: `assets/art/nordic`. Style: `art/nordic/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/modern.mjs`. Average score 2.9. 12 pictures, about $2.62.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Fjord mountains ×2 | `.m1 .m2` | SVG | 2 | Plain triangles | Paint | 2 at 4K | Done |
| Lake and shore ×2 | `.lake .m3` | SVG | 2 | A flat band | Paint | 1 at 4K | Done |
| Pines ×26 | `.trees` | SVG | 3 | Same tree, different size | Paint | 1 at 2K | Done |
| Red cabin | `.cabin` | SVG | 3 | Charming; cut off on phones | Paint | 1 at 1K | Done |
| Sun and moon | `.sun` | SVG | 3 | Plain disc | Refine |  | Done |
| Evening version | `body.evening` | CSS colours | 3 | Works; painted light would lift it | Paint | 2 at 4K | Done |
| Portrait arch | `.letter .portrait` | Photo | 4 | Quiet and right | Keep |  | No change |
| Trail path ×4 | `.hut .path` | SVG | 4 | Good | Keep |  | No change |
| Huts ×5 | `.hut i svg` | SVG | 2 | A house icon five times | Paint | 1 at 2K | Done |
| Workshop wall | `.wall` | CSS | 3 | Wood grain looks printed | Paint | 1 at 2K | Done |
| Hanging tools ×7 | `.rail` | CSS labels | 2 | Only words hang here | Paint | 1 at 2K | Done |
| Tool tags ×48 | `.rail li` | CSS | 4 | Good | Keep |  | No change |
| Landscape prints ×2 | `.prints div` | CSS gradients | 2 | Three triangles | Paint | 2 at 2K | Done |
| Book spines ×8 | `.books li` | CSS | 3 | Fine | Refine |  | Done |
| Evening button | `.world-nav button` | CSS | 4 | Quiet | Keep |  | No change |

### Vaporwave (`vaporwave`)
Batch four, 22 December 2026: painted and wired in. Files: `assets/art/vaporwave`. Style: `art/vaporwave/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/vintage.mjs`. Average score 2.7. 6 pictures, about $1.16.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Sunset sky | `.set` | SVG | 3 | Right colours; no clouds | Paint | 1 at 4K | Done |
| Striped sun | `.set circle` | SVG | 4 | Iconic; keep crisp | Keep |  | No change |
| Mountains | `.set path` | SVG | 2 | Rough triangles | Paint |  | Done |
| Palms ×2 | `palm()` | SVG | 2 | Leaves are blades | Paint | 1 at 2K | Done |
| Marble bust | none yet | Missing | 1 | The signature of the style is absent; must be original | Paint | 1 at 2K | Done |
| Neon floor | `.floor` | CSS | 4 | Good perspective | Keep |  | No change |
| Chrome name | `h1` | CSS | 3 | Outline type; hard to read at the overlap | Refine |  | Done |
| Window frames ×7 | `.desk-window .window-handle` | CSS | 4 | Accurate and crisp | Keep |  | No change |
| Window buttons ×21 | `.window-buttons i` | CSS | 3 | Empty squares; no symbols | Refine |  | Done |
| Desktop icons ×7 | `.selector` | Missing | 1 | Tabs have no icons | Paint | 1 at 1K | Done |
| Cassette and disc ×2 | none yet | Missing | 1 | None | Paint | 1 at 1K | Done |
| Lower desktop | `.desktop` | CSS gradient | 2 | Plain teal | Combine | 1 at 2K | Done |
| CRT mode | `body.crt` | CSS | 4 | Good | Keep |  | No change |
| Portrait window and nav bar ×2 | `.w2 .portrait, .world-nav` | Photo, CSS | 4 | Good | Keep |  | No change |

### Art Deco (`artdeco`)
Batch four, 22 December 2026: painted and wired in. Files: `assets/art/artdeco`. Style: `art/artdeco/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/vintage.mjs`. Average score 2.9. 6 pictures, about $1.26.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Gold sunburst | `.burst` | SVG | 4 | Fine lines; no metal | Combine | 1 at 4K | Done |
| Side towers ×6 | `.towers i` | CSS | 3 | Flat stripes | Refine |  | Done |
| Name frame | `.bill` | CSS | 3 | Lines only | Paint | 1 at 2K | Done |
| Fans top and bottom ×2 | `.bill::before .bill::after` | CSS | 3 | Good; needs foil | Refine |  | Done |
| Gold lettering ×7 | `h1 h2` | CSS gradient | 4 | Excellent | Keep |  | No change |
| Dividers ×6 | `h2::after` | CSS | 3 | Very small | Refine |  | Done |
| Curtain and stage | none yet | Missing | 1 | A theatre bill with no theatre | Paint | 1 at 4K | Done |
| Act emblems ×7 | `.act` | Missing | 1 | Numerals only | Paint | 1 at 2K | Done |
| Open and close signs ×7 | `summary::after` | Text | 3 | Swap for a drawn chevron | Refine |  | Done |
| Portrait cameo | `.oval .portrait` | Photo in a ring | 3 | Tint is good; ring is flat | Paint | 1 at 2K | Done |
| Career frames, line and markers ×11 | `.job .job::before .jobs::before` | CSS | 4 | Elegant | Keep |  | No change |
| Repertoire plaques ×7 | `.skill-group` | CSS | 3 | Good shape | Refine |  | No change |
| Box office ticket | `footer` | Missing | 2 | Plain text | Paint | 1 at 1K | Done |
| Header glow and nav line ×2 | `header .world-nav` | CSS | 3 | Fine under the stage | Refine |  | No change |

### Dossier (`dossier`)
Batch four, 22 December 2026: painted and wired in. Files: `assets/art/dossier`. Style: `art/dossier/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/places.mjs`. Average score 2.6. 9 pictures, about $1.59.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Desk | `body` | CSS gradient | 2 | Green void | Paint | 1 at 2K | Done |
| Folder and tab ×2 | `.folder .tab` | CSS | 3 | No worn edge | Paint | 1 at 2K | Done |
| Paper sheets ×12 | `.paper .career .skill-group .degree .certs` | CSS | 2 | Perfectly clean paper | Paint | 1 at 2K | Done |
| Paper clip | `.clip .clip::after` | CSS | 2 | Thick grey loop | Paint | 1 at 1K | Done |
| Photograph | `.mug` | Photo | 4 | Good police-file look | Keep |  | No change |
| Open file stamp | `.stampd` | CSS | 3 | Edges too clean; keep live text | Refine |  | Done |
| Fingerprint | `.print` | SVG arcs | 2 | Looks like a Wi-Fi icon | Paint | 1 at 1K | Done |
| Exhibit tape ×7 | `.exhibit::before` | CSS | 2 | Faint strips | Paint | 1 at 1K | Done |
| Exhibit tags ×7 | `.ex` | CSS | 3 | Red labels; add string and hole | Refine |  | Done |
| Exhibit photos ×7 | `.exhibit` | Missing | 1 | No evidence to look at | Paint | 2 at 2K | Done |
| Highlighter ×7 | `.desc` | CSS | 4 | Nice detail | Keep |  | No change |
| Staples and coffee stain ×2 | none yet | Missing | 1 | None | Paint | 1 at 1K | Done |
| Redaction bars | `body.redacted` | CSS | 4 | Works; add marker texture | Refine |  | Done |
| Redact button | `.world-nav button` | CSS | 4 | Clear | Keep |  | No change |

### Dota 2 (`dota2`)
Batch four, 22 December 2026: painted and wired in. Files: `assets/art/dota2`. Style: `art/dota2/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/play.mjs`. Average score 2.8. 14 pictures, about $2.71.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Hero portrait | `.hero img, krishna-cutout.webp` | Cut-out photo | 2 | A holiday photo, not a hero | Paint | 1 at 4K | Done |
| Backdrop | `header` | CSS | 2 | Grey diagonal | Paint | 1 at 4K | Done |
| Embers | none yet | Missing | 1 | Still scene | Combine | 1 at 1K | Done |
| Ability icons ×7 | `.tile` | SVG glyphs | 2 | Line icons on gradients | Paint | 2 at 2K | Done |
| Large ability art ×7 | `.show svg` | SVG glyphs | 1 | The small icon, enlarged | Paint | 7 at 2K | Done |
| Talent tree emblem ×2 | `.talent .attr svg` | SVG | 3 | Fine; add metal | Paint | 1 at 1K | Done |
| Talent levels ×7 | `.lvl` | CSS | 3 | Plain rings | Combine | 1 at 1K | Done |
| Talent bars ×14 | `.skill-groups h3 .stack` | CSS | 4 | Good fade | Keep |  | No change |
| Small card | `.card .portrait` | Photo | 3 | Should use the hero painting | Combine |  | Done |
| Area bars ×7 | `.roles i` | CSS | 4 | Clear | Keep |  | No change |
| Selected ability state | `button[aria-pressed]` | CSS | 3 | White border; add glow | Refine |  | Done |
| Match rows ×5 | `.job` | CSS | 3 | Plain | Refine |  | Done |
| Email button | `.email` | CSS | 3 | Green button echoes the real game; recolour | Refine |  | No change |
| Side rail | `.rail::after` | CSS | 4 | Good | Keep |  | No change |
| Statistics strip | `.strip` | CSS | 4 | Clear | Keep |  | No change |

## Group B

### Claymorphism (`claymorphism`)
Batch four, 22 December 2026: painted and wired in. Files: `assets/art/claymorphism`. Style: `art/claymorphism/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/bold.mjs`. Average score 2.5. 7 pictures, about $1.28.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Project objects ×7 | `.shape` | CSS shapes | 1 | Two pills each; nobody can tell what they are | Paint | 2 at 2K | Done |
| Hero blobs ×4 | `.blob` | CSS | 2 | Plain balls | Paint | 1 at 2K | Done |
| Portrait frame | `.bust` | CSS | 3 | Fine; needs thumb marks | Paint | 1 at 2K | Done |
| Buttons ×4 | `.resume .visit .world-nav button` | CSS | 3 | Good; pressed state is weak | Refine |  | Done |
| Cards ×7 | `.clay-object` | CSS | 4 | Soft and clear | Keep |  | No change |
| Career beads ×5 | `.ball` | CSS | 2 | Shiny buttons with letters | Paint | 1 at 2K | Done |
| String | `.string` | CSS line | 1 | Ruler-straight | Refine |  | Done |
| Glass jars ×7 | `.scoop` | CSS | 2 | A white outline | Combine | 1 at 2K | Done |
| Marbles ×48 | `.jar li` | CSS | 3 | Hold live words; better light | Refine |  | No change |
| Medals ×2 | `.medal b` | CSS | 2 | No ribbon | Combine | 1 at 1K | Done |
| Certificate buttons ×8 | `.buttons li` | CSS | 4 | Good | Keep |  | No change |
| Footer slab | `footer` | CSS | 3 | Fine | Refine |  | No change |

### Isometric (`isometric`)
Batch four, 22 December 2026: painted and wired in. Files: `assets/art/isometric`. Style: `art/isometric/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/bold.mjs`. Average score 2.4. 9 pictures, about $1.61.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Buildings ×7 | `.building box()` | SVG | 2 | Seven identical towers | Paint | 3 at 2K | Done |
| Building signs ×7 | `.sign` | SVG text | 4 | Live and clear; two overlap | Refine |  | No change |
| Ground and road ×2 | `.ground .road .dash` | SVG | 3 | Bare | Combine | 1 at 2K | Done |
| Trees ×6 | `.tree` | SVG | 2 | Green dots | Paint | 1 at 1K | Done |
| Park | `.park` | SVG | 2 | Three trees on a square | Paint |  | Done |
| Car | `.car` | SVG | 1 | A box | Paint | 1 at 1K | Done |
| People and street things | none yet | Missing | 1 | Nobody lives here | Paint | 1 at 1K | Done |
| Selected building | `[aria-pressed]` | SVG | 2 | Hard to notice | Refine |  | Done |
| Night windows | none yet | Missing | 2 | Asked for in the brief | Combine | 1 at 2K | Done |
| Career storeys ×5 | `.job` | CSS | 3 | Clean | Keep |  | No change |
| Supply crates ×7 | `.skill-group` | CSS skew | 2 | Tilted cards, not crates | Combine | 1 at 2K | Done |
| Sky | `body` | CSS | 3 | Add soft clouds | Refine |  | Done |
| Project card | `.project-reader` | CSS | 4 | Clear | Keep |  | No change |

### Origami (`origami`)
Batch four, 22 December 2026: painted and wired in. Files: `assets/art/origami`. Style: `art/origami/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/bold.mjs`. Average score 2.6. 6 pictures, about $1.08.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Crane | `.crane` | SVG | 3 | Good folds; no paper | Paint | 1 at 2K | Done |
| Panel behind the crane | `header::before` | CSS | 3 | Fine | Refine |  | No change |
| Folded models ×7 | `.fold` | Missing | 1 | No model for any project | Paint | 2 at 2K | Done |
| Fold strips and corners ×14 | `.fold summary` | CSS | 4 | Clever and crisp | Keep |  | No change |
| Unfolded sheet ×7 | `.fold .work` | CSS | 3 | Creases too soft | Refine |  | Done |
| Career sheets and corners ×10 | `.job .job::after` | CSS | 3 | Good | Refine |  | No change |
| Paper stock cards ×7 | `.skill-group` | CSS | 3 | Pattern hardly shows | Combine | 1 at 2K | Done |
| Paper background | `body` | CSS lines | 2 | Thin lines; no fibre | Paint | 1 at 1K | Done |
| Paper plane | `footer` | Missing | 1 | "Send a paper plane" has no plane | Paint | 1 at 1K | Done |

### Retro (`retro`)
Batch four, 22 December 2026: painted and wired in. Files: `assets/art/retro`. Style: `art/retro/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/vintage.mjs`. Average score 2.8. 11 pictures, about $2.03.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Stripes | `.rainbow` | SVG | 4 | Perfect period shape; add ink texture | Refine |  | No change |
| Turntable body | `.deck` | CSS stripes | 2 | Mechanical wood | Paint | 1 at 2K | Done |
| Vinyl and platter ×2 | `.vinyl .platter` | CSS | 4 | Convincing and turns well | Refine |  | Done |
| Record label | `.vinyl i` | CSS | 3 | Plain halves | Refine |  | Done |
| Tonearm | `.arm` | SVG | 2 | Grey pipe | Paint | 1 at 1K | Done |
| Knobs ×2 | `.knobs i` | CSS | 3 | Fine | Refine |  | No change |
| Sleeve pictures ×7 | `.sleeve .art` | CSS rings | 2 | One pattern, recoloured seven times | Paint | 7 at 2K | Done |
| Track list ×7 | `.selector button` | CSS | 4 | Clear | Keep |  | No change |
| Speakers ×2 | none yet | Missing | 1 | Asked for in the brief | Paint | 1 at 2K | Done |
| Portrait circle | `.notes .portrait` | Photo | 3 | Tint works | Keep |  | No change |
| Instruments ×7 | `.skill-group` | CSS cards | 1 | Called instruments; shows none | Paint | 1 at 2K | Done |
| Footer stripes | `footer` | CSS | 4 | Good | Keep |  | No change |

### Aero (`aero`)
Batch four, 22 December 2026: painted and wired in. Files: `assets/art/aero`. Style: `art/aero/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/light.mjs`. Average score 3.1. 8 pictures, about $1.44.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Wallpaper | `.wall` | SVG | 3 | Good mood; simple hills | Paint | 1 at 4K | Done |
| Bubbles ×7 | `.wall circle` | SVG | 3 | Fine; painted light is better | Paint | 1 at 1K | Done |
| Folder icons ×4 | `.icons i` | CSS | 2 | Four recoloured folders | Paint | 1 at 1K | Done |
| Project program icons ×7 | `.explorer .selector` | Missing | 1 | Words only | Paint | 1 at 2K | Done |
| Window glass ×6 | `.desk-window` | CSS | 4 | Excellent | Keep |  | No change |
| Window buttons ×18 | `.window-buttons i` | CSS | 3 | No symbols; close glow missing | Refine |  | Done |
| Address bar arrows ×2 | `.address b` | CSS | 3 | Blue balls; no arrows | Refine |  | Done |
| Glass orb | `.orb` | CSS | 3 | Letter K; needs normal, hover, pressed | Paint | 3 at 1K | Done |
| Clock | `.face` | CSS | 3 | Plain dial | Combine | 1 at 1K | Done |
| Taskbar and start menu ×2 | `.taskbar .start-menu` | CSS | 4 | Good | Keep |  | No change |
| Lower page background | `.docs` | CSS | 3 | Repeats the sky | Refine |  | No change |
| Panels and chips ×55 | `.skill-group li` | CSS | 4 | Good | Keep |  | No change |
| Portrait in the welcome window | `.w-hello .portrait` | Photo | 4 | Good | Keep |  | No change |

### Holographic (`holographic`)
Batch five, 22 December 2026: painted and wired in. Files: `assets/art/holographic`. Style: `art/holographic/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/light.mjs`. Average score 3.0. 12 pictures, about $2.24.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Foil ×10 | `.foil .holo .side .inner footer` | CSS | 3 | Rainbow stripes, not foil | Combine | 3 at 2K | Done |
| Card pictures ×7 | `.holo span` | A letter | 1 | One letter per card | Paint | 7 at 2K | Done |
| Ticket cut-outs | `.ticket mask` | CSS mask | 3 | One notch is misplaced | Refine |  | Done |
| Portrait stub | `.stub .portrait` | Photo | 3 | Multiply tint loses the face | Paint | 1 at 2K | Done |
| Holo stamp | none yet | Missing | 2 | Brief asks for one | Refine |  | Done |
| Bar code | `.bars` | CSS | 4 | Fine | Keep |  | No change |
| Tour stubs ×5 | `.tstub` | CSS | 3 | Good | Refine |  | No change |
| Stickers ×48 | `.sheet li` | CSS | 3 | Live words; add peel edge | Refine |  | No change |
| Grading cases ×2 | `.slab` | CSS | 2 | No plastic | Combine | 1 at 2K | Done |
| Certificate pins ×8 | `.pins li` | CSS | 4 | Good | Keep |  | No change |
| Foil headings ×4 | `h2` | CSS | 4 | Good; some letters are low contrast | Refine |  | No change |
| Tilt slider | `input` | CSS | 4 | Works | Keep |  | No change |

### Film Grain (`filmgrain`)
Batch five, 22 December 2026: painted and wired in. Files: `assets/art/filmgrain`. Style: `art/filmgrain/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/vintage.mjs`. Average score 2.7. 15 pictures, about $2.67.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Contact sheet frames ×7 | `.shot img` | My photo seven times | 1 | Repeats one photo; says nothing about the projects | Paint | 7 at 2K | Done |
| Film edges | `.strips` | CSS | 3 | Good holes; edge marks thin | Refine |  | No change |
| Red pencil ring | `button::after` | CSS | 3 | Smooth ellipse | Refine |  | Done |
| Negative view | `body.negatives` | CSS invert | 3 | Text goes negative too; pencil turns pink | Refine |  | No change |
| Print paper | `.print` | CSS | 3 | Fine | Refine |  | No change |
| Portrait print | `.single figure` | Photo | 4 | Good | Keep |  | No change |
| Slide mounts ×5 | `.mount` | CSS | 2 | My face five more times | Combine | 5 at 1K | Done |
| Light table | `.slides` | CSS | 2 | Grey box; no glow | Paint | 1 at 2K | Done |
| Film canisters ×7 | `.can i` | CSS | 2 | Shiny pipes | Paint | 1 at 2K | Done |
| Film leaders ×7 | `.can div` | CSS | 3 | Fine | Refine |  | No change |
| Loupe and pencil ×2 | none yet | Missing | 1 | None | Paint | 1 at 1K | Done |
| Darkroom log | `.log` | HTML table | 4 | Right | Keep |  | No change |
| Certificate negatives | `.sleeve` | CSS | 3 | Good | Keep |  | No change |
| Footer film | `footer::before` | CSS | 4 | Good | Keep |  | No change |

### Industrial (`industrial`)
Batch five, 22 December 2026: painted and wired in. Files: `assets/art/industrial`. Style: `art/industrial/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/bold.mjs`. Average score 2.7. 8 pictures, about $1.43.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Floor plate | `body` | SVG data | 3 | Repeats clearly | Paint | 1 at 1K | Done |
| Panels ×5 | `header .bench .career .skills .learning footer` | CSS | 3 | Clean paper, not steel | Paint | 1 at 2K | Done |
| Warning stripes ×3 | `.stripe h2` | CSS | 4 | Crisp; add scuffs | Refine |  | Done |
| Name plate and screws ×5 | `.plate .plate i` | CSS | 3 | Smooth steel | Paint | 1 at 2K | Done |
| Unit tabs ×7 | `.rack button` | CSS | 3 | Good | Refine |  | No change |
| Product units ×7 | `.sheet` | Missing | 1 | No machine for any unit | Paint | 2 at 2K | Done |
| Sheet size slider | `input` | CSS | 3 | Browser style; make it a lever | Combine | 1 at 1K | Done |
| Tool crib objects ×7 | `.skill-group` | CSS boxes | 1 | No tools | Paint | 1 at 2K | Done |
| Inspection tags ×2 | none yet | Missing | 2 | Asked for in the brief | Paint | 1 at 1K | Done |
| Stencil name | `h1` | Type | 4 | Strong | Keep |  | No change |

### Chalkboard (`chalkboard`)
Batch five, 22 December 2026: painted and wired in. Files: `assets/art/chalkboard`. Style: `art/chalkboard/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/play.mjs`. Average score 3.1. 6 pictures, about $1.18.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Board surface | `.board` | SVG noise | 3 | Smears look blurred, not dusty | Paint | 1 at 4K | Done |
| Wooden frame | `.board border-image` | CSS | 3 | Smooth | Paint | 1 at 2K | Done |
| Classroom wall | `body` | CSS lines | 2 | Lined paper for a wall | Paint | 1 at 2K | Done |
| Tray | `.tray` | CSS | 3 | Fine | Paint | 1 at 2K | Done |
| Chalk sticks and duster ×4 | `.tray i .tray b` | CSS | 2 | Pills | Paint | 1 at 1K | Done |
| Layer diagram | `.stack-d` | SVG | 3 | Lines too clean | Refine |  | Done |
| Lesson drawings ×7 | `.note svg` | SVG | 2 | Neat icons, not chalk | Paint | 1 at 2K | Done |
| Underlines ×6 | `h2::after` | SVG data | 4 | Good | Keep |  | No change |
| Chalk card outlines ×7 | `.note` | CSS | 4 | Good wobble | Keep |  | No change |
| Colour buttons ×5 | `.sticks button` | CSS | 3 | Clear | Refine |  | No change |
| Drawing canvas | `#chalk-canvas` | Canvas | 4 | Works well; do not touch | Keep |  | No change |
| Ticks and stars ×63 | `li::before` | Text | 4 | Good | Keep |  | No change |

### Newspaper (`newspaper`)
Batch five, 22 December 2026: painted and wired in. Files: `assets/art/newspaper`. Style: `art/newspaper/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/modern.mjs`. Average score 2.9. 7 pictures, about $1.28.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Portrait | `.splash .portrait` | Photo | 3 | Clean photo; should be halftone or engraved | Paint | 1 at 2K | Done |
| Lead pictures ×3 | `.second .third .story` | Missing | 1 | No illustration on the page | Paint | 3 at 2K | Done |
| Masthead ornament | `.mast` | Missing | 2 | Bare | Paint | 1 at 1K | Done |
| Masthead lettering | `.mast h1` | Type | 4 | Excellent | Keep |  | No change |
| Paper and fold | `body` | Flat fill | 2 | No paper | Paint | 1 at 2K | Done |
| Section marks ×4 | `h2` | CSS rules | 3 | Good; add small marks | Refine |  | No change |
| Classified drawings ×7 | `.skill-group` | Missing | 1 | Text only | Paint | 1 at 2K | Done |
| Column rules | `.front` | CSS | 4 | Right | Keep |  | No change |
| Pink edition | `body.edition` | CSS | 4 | Works | Keep |  | No change |
| Drop cap | `.copy` | CSS | 4 | Good | Keep |  | No change |
| Pink edition button | `.world-nav button` | Text | 4 | Right | Keep |  | No change |

### Maximalist (`maximalist`)
Batch five, 22 December 2026: painted and wired in. Files: `assets/art/maximalist`. Style: `art/maximalist/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/bold.mjs`. Average score 2.8. 10 pictures, about $1.87.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Checks, dots, waves ×3 | `.pat` | CSS | 3 | Simple web patterns | Paint | 3 at 2K | Done |
| Florals, fruit, animals | none yet | Missing | 1 | Maximal needs far more | Paint | 2 at 2K | Done |
| Portrait frame | `.frame` | CSS | 3 | Striped border | Paint | 1 at 2K | Done |
| Turning badge | `.spin` | SVG | 4 | Fun | Keep |  | No change |
| Project patterns ×7 | `.work` | CSS | 3 | Seven stripe variants | Paint | 2 at 2K | Done |
| Ribbon | `.ribbon` | CSS | 4 | Good | Keep |  | No change |
| Nav bunting | `.world-nav` | CSS | 3 | Fine | Refine |  | No change |
| Career cards ×5 | `.job` | CSS | 2 | Plain blocks | Combine | 1 at 2K | Done |
| Tool cards ×7 | `.skill-group` | CSS | 3 | Stitched edge is nice | Refine |  | No change |
| School border | `.learning` | CSS | 3 | Fine | Refine |  | No change |
| Stickers | none yet | Missing | 1 | None | Paint | 1 at 2K | Done |
| Remix colours | `.remixed` | CSS hue | 3 | Can turn my photo red; protect it | Refine |  | No change |
| Hero background glow | `header` | CSS gradient | 3 | Gives way to the painted patterns | Refine |  | No change |

### Pixel Art (`pixelart`)
Batch five, 22 December 2026: painted and wired in. Files: `assets/art/pixelart`. Style: `art/pixelart/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/play.mjs`. Average score 2.3. 5 pictures, about $0.91.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| My sprite, four walking frames ×4 | `hero sprite()` | Text grid SVG | 2 | Blocky; no walk; face not like me | Combine | 1 at 2K | Done |
| Trees ×31 | `tree sprite()` | Text grid SVG | 3 | One tree | Refine |  | Done |
| Grass, path, water ×3 | `.game-arena .pa .wa` | CSS | 2 | Checkerboards | Combine | 1 at 2K | Done |
| Bridge | none yet | Missing | 2 | None | Refine |  | No change |
| Chest, closed and open ×2 | `chest sprite()` | Text grid SVG | 2 | No open drawing | Refine |  | Done |
| Project items ×7 | `.game-signal` | Missing | 1 | Every chest is the same inside | Combine | 1 at 2K | Done |
| Dialog portrait | `krishna-pixel.png` | Shrunk photo | 2 | Not real pixel art | Combine | 1 at 2K | Done |
| Pad and buttons ×12 | `.game-controls button` | CSS | 4 | Good | Keep |  | No change |
| Panels ×13 | `.dialog .job .skill-group` | CSS | 4 | Good | Keep |  | No change |
| Level icons ×5 | `.job` | Missing | 1 | None | Combine | 1 at 1K | Done |

### Minecraft (`minecraft`)
Batch five, 22 December 2026: painted and wired in. Files: `assets/art/minecraft`. Style: `art/minecraft/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/play.mjs`. Average score 2.8. 4 pictures, about $0.81.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Block textures ×7 | `.grass .dirt .stone .plank .glass .wood .leaf` | CSS | 2 | Flat checks | Combine | 1 at 2K | Done |
| Page dirt | `body` | CSS | 2 | Checkerboard hurts text | Refine |  | No change |
| Clouds ×3 | `.cl` | CSS | 3 | Fine | Refine |  | No change |
| Sun | `.sunb` | CSS | 3 | Fine | Refine |  | No change |
| Tree and hut in the world ×2 | `terrain()` | HTML cells | 3 | Must stay editable | Keep |  | No change |
| Hotbar and slots ×6 | `.hotbar button` | CSS | 4 | Good | Keep |  | No change |
| Pickaxe icon | `.erase` | CSS | 2 | A smudge | Refine |  | Done |
| Project items ×7 | `icons sprite()` | Text grid SVG | 2 | Eight pixels wide; unclear | Combine | 1 at 2K | Done |
| Advancement icons ×5 | `.ico` | Same icons again | 2 | Repeats the project icons | Combine | 1 at 1K | Done |
| Panels and bevels ×11 | `.gui .tip .job` | CSS | 4 | Good; own look | Refine |  | No change |
| Name | `h1` | Type | 3 | Low contrast on the sky | Refine |  | No change |
| Far hills | `header` | CSS gradient | 2 | Empty sky above the blocks | Combine | 1 at 4K | Done |
| Stone buttons ×4 | `.resume .visit .world-nav button` | CSS | 4 | Good pressed state | Keep |  | No change |

### Time Machine (`timemachine`)
Batch five, 22 December 2026: painted and wired in. Files: `assets/art/timemachine`. Style: `art/timemachine/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/wonders.mjs`. Average score 3.4. 6 pictures, about $1.05.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Time dial | `.dial #tm-range` | CSS | 4 | Excellent | Keep |  | No change |
| 1995: tiled background, icons, line ×4 | `[data-era=web1]` | CSS | 3 | True, but few of the famous details | Refine | 1 at 1K | No change |
| 2000: splash art | `[data-era=flash]` | CSS | 3 | Diagonal bar only | Paint | 1 at 2K | Done |
| 2005: badge, reflections ×3 | `[data-era=web2] .burst` | CSS | 4 | Very true | Refine |  | No change |
| 2010: leather, stitching, icons ×3 | `[data-era=skeuo]` | CSS | 3 | Good; leather is flat | Paint | 2 at 1K | Done |
| 2013: flat icons ×7 | `[data-era=flat]` | CSS | 3 | No icons at all | Refine |  | No change |
| 2017: start-up illustration | `[data-era=startup]` | CSS blob | 2 | Blob without the people illustration | Paint | 1 at 2K | Done |
| 2022: dark gradients | `[data-era=now]` | CSS | 4 | True | Keep |  | No change |
| 2027: floating objects | `[data-era=future]` | CSS | 3 | Rings only | Paint | 1 at 2K | Done |
| Browser frame | `.chrome` | CSS | 4 | Accurate, own design | Keep |  | No change |
| Year card | `.thatyear` | CSS | 4 | Good in all eight | Keep |  | No change |
| NEW signs ×2 | `h3::after` | Text | 3 | Should blink like then | Refine |  | No change |
| Portrait in eight treatments | `.mast .portrait` | CSS on photo | 4 | Each era is right | Keep |  | No change |
| Play button and 1995 link arrows ×7 | `.tm-play .brand::before .theme-fallback::before` | CSS, text | 4 | Good | Keep |  | No change |

### Handwritten (`handwritten`)
Batch five, 22 December 2026: painted and wired in. Files: `assets/art/handwritten`. Style: `art/handwritten/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/sections.mjs`. Average score 3.2. 4 pictures, about $0.70.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Desk | `body` | CSS | 2 | Brown stripes | Paint | 1 at 2K | Done |
| Ruled paper ×5 | `.pg` | CSS | 4 | Right; add slight fibre | Refine |  | No change |
| Spiral | `.spiral` | CSS | 3 | Wire has no light | Paint | 1 at 1K | Done |
| Photo and tape ×2 | `.stuck .stuck i` | CSS | 3 | Tape is flat | Paint | 1 at 1K | Done |
| Arrow | `.arrow` | SVG | 4 | Same pen; good | Keep |  | No change |
| Project doodles ×7 | `.dood` | SVG | 3 | Right line; too few | Refine |  | Done |
| Margin doodles | none yet | Missing | 2 | Pages are very tidy | Refine |  | No change |
| Pens, clips, eraser ×4 | none yet | Missing | 1 | Empty desk | Paint | 1 at 2K | Done |
| Pen colour buttons ×4 | `.pens button` | CSS | 4 | Clear | Keep |  | No change |
| Yellow notes ×2 | `.note .email` | CSS | 3 | No curl | Refine |  | Done |
| Mind map ×8 | `.mind .spokes .branch` | SVG, CSS | 4 | Good and live | Keep |  | No change |
| Red marks ×10 | `.mark .ticks li` | CSS | 3 | Ellipses too smooth | Refine |  | No change |
| Name in my handwriting | `h1` | My font | 5 | Personal and real | Keep |  | No change |
| Nav strip and typing field ×2 | `.world-nav .tryit input` | CSS | 4 | Clear | Keep |  | No change |

### Risograph (`risograph`)
Batch five, 22 December 2026: painted and wired in. Files: `assets/art/risograph`. Style: `art/risograph/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/vintage.mjs`. Average score 3.6. 8 pictures, about $1.49.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Portrait halftone | `.face` | CSS mask | 4 | Great; sharpen the tone map | Combine | 1 at 2K | Done |
| Large ink shapes ×3 | `.plate` | CSS | 3 | Plain shapes; keep three layers | Refine |  | No change |
| Project prints ×7 | `.ink` | CSS shapes | 2 | Abstract; projects not recognisable | Combine | 7 at 2K | Done |
| Name overprint | `h1::after` | CSS | 4 | Excellent | Keep |  | No change |
| Paper grain | `body` | SVG noise | 4 | Good | Refine |  | No change |
| Ink drawer cards ×7 | `.skill-group` | CSS dots | 3 | Dots make text busy | Refine |  | Done |
| Shift the ink | `body.overprint` | CSS | 4 | Must keep working | Keep |  | No change |
| Section bars ×3 | `.pull .job footer` | CSS | 4 | Bold | Keep |  | No change |
| Ink button | `.world-nav button` | CSS | 4 | Good | Keep |  | No change |

## Group C

### 3D (`3d`)
Batch six, 22 December 2026: painted and wired in. Files: `assets/art/3d`. Style: `art/3d/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/wonders.mjs`. Average score 3.9. 1 picture, about $0.16.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Letters and shelf | `src/3d.js name` | three.js | 4 | Lovely; wood grain could be finer | Refine |  | Done |
| Project toys ×7 | `src/3d.js` | three.js | 4 | Clear ideas; add small details | Refine |  | No change |
| Ball and track ×2 | `src/3d.js` | three.js | 4 | Good | Keep |  | No change |
| Year numbers ×5 | `src/3d.js` | three.js | 4 | Good | Keep |  | No change |
| Platforms ×13 | `src/3d.js` | three.js | 3 | Painted maple on the name shelf; round decks keep their plain colours | Combine | 1 at 1K | Done |
| Marbles, cap, bucket ×3 | `src/3d.js` | three.js | 4 | Good | Keep |  | No change |
| Text panels ×16 | `.slab::before` | CSS | 4 | Readable | Keep |  | No change |
| Buttons ×2 | `.run-tools button` | CSS | 4 | Good | Keep |  | No change |
| Small portrait and no-JavaScript fallback ×2 | `.first .portrait .run-canvas` | Photo | 4 | Good | Keep |  | No change |

### Living Ink (`livingink`)
Batch six, 22 December 2026: painted and wired in. Files: `assets/art/livingink`. Style: `art/livingink/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/wonders.mjs`. Average score 3.5. 9 pictures, about $1.50.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Portrait source | `krishna-ink.webp` | Two-tone map | 3 | Eyes and glasses turn to noise | Paint | 1 at 2K | Done |
| Project figures ×7 | `livingink.js` | Canvas shapes | 3 | Some unclear when formed | Paint | 7 at 1K | Done |
| Graduation cap | `livingink.js` | Canvas shape | 3 | Simple | Paint | 1 at 1K | Done |
| Signature | `livingink.js` | My font | 4 | Personal | Keep |  | No change |
| Years and words ×2 | `livingink.js` | Canvas text | 4 | Good | Keep |  | No change |
| Controls ×3 | `.ink-tools button` | CSS | 4 | Good | Keep |  | No change |

### Neubrutalism (`neubrutalism`)
Batch six, 22 December 2026: painted and wired in. Files: `assets/art/neubrutalism`. Style: `art/neubrutalism/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/bold.mjs`. Average score 3.6. 0 pictures, about $0.00.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Burst | `.burst` | SVG | 3 | Empty star | Refine |  | Done |
| Project icons ×7 | `.sticker-work` | Missing | 2 | Cards need chunky marks | Refine |  | Done |
| Loose stickers ×5 | none yet | Missing | 2 | Only one sticker | Refine |  | Done |
| Cards and shadows ×16 | `.sticker-work .jobs .skill-group .degree .certs` | CSS | 5 | Exactly right | Keep |  | No change |
| Tape | `.tape` | CSS | 4 | Good | Keep |  | No change |
| Photo | `.shot` | CSS tint | 4 | Strong | Keep |  | No change |
| Buttons ×4 | `.sticker .resume .visit .world-nav button` | CSS | 4 | Good pressed state | Keep |  | No change |
| Name block, bio, about, footer ×4 | `h1 .card-bio .about footer` | CSS | 5 | Exactly right | Keep |  | No change |

### Bauhaus (`bauhaus`)

Markup: `scripts/worlds/bold.mjs`. Average score 3.8. 0 pictures, about $0.00.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Hero composition ×7 | `.comp i` | CSS | 4 | Good; tighten alignments | Refine |  | No change |
| Project marks ×7 | `.geo` | SVG | 3 | Balance differs; two look alike | Refine |  | Done |
| Career shapes ×5 | `.job::before` | CSS | 4 | Right | Keep |  | No change |
| Recompose button | `.world-nav button` | CSS | 4 | Good | Keep |  | No change |

### Bento Box (`bentobox`)
Batch six, 22 December 2026: painted and wired in. Files: `assets/art/bentobox`. Style: `art/bentobox/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/modern.mjs`. Average score 4.0. 1 picture, about $0.19.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Portrait tile | `.pic` | Photo | 4 | Good | Keep |  | No change |
| Project objects ×7 | `.tile` | Missing | 3 | Clean without; try one small object each | Paint | 1 at 2K | Done |
| Clock face | `.face` | CSS | 4 | Good | Keep |  | No change |
| Tiles ×12 | `.tile` | CSS | 5 | Right | Keep |  | No change |
| Shuffle button | `.world-nav button` | CSS | 4 | Good | Keep |  | No change |

### Mobile App (`mobile`)
Batch six, 22 December 2026: painted and wired in. Files: `assets/art/mobile`. Style: `art/mobile/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/modern.mjs`. Average score 3.0. 1 picture, about $0.19.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Wallpaper | `body` | CSS | 3 | Soft blobs | Refine |  | Done |
| Phone body | `.phone .phone::before .island` | CSS | 3 | Needs a metal edge | Refine |  | Done |
| Project app icons ×7 | `.stories i` | CSS circle with a letter | 2 | Letters only | Paint | 1 at 2K | Done |
| Project covers ×7 | `.cover` | CSS gradient | 2 | Only a name | Combine |  | Done |
| Tab icons ×5 | `.app-tabs svg` | SVG | 3 | Uneven weights | Refine |  | Done |
| Portrait ring | `.who .portrait` | CSS | 4 | Good | Keep |  | No change |
| Buttons and rows ×7 | `.acts .footer-links` | CSS | 4 | Good | Keep |  | No change |

### Corporate (`corporate`)
Batch six, 22 December 2026: painted and wired in. Files: `assets/art/corporate`. Style: `art/corporate/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/modern.mjs`. Average score 3.7. 0 pictures, about $0.00.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Hero texture | `.lead` | Flat fill | 3 | A little empty | Refine |  | Done |
| Portrait | `.lead .portrait` | Photo | 4 | Right | Keep |  | No change |
| Project icons ×7 | `.case-study` | Missing | 3 | Quiet matching set would help scanning | Refine |  | Done |
| Tabs, filters, table ×3 | `.filterbar .tablist .tablewrap` | CSS | 4 | Clear | Keep |  | No change |
| Certificate cards ×10 | `.creds .certgrid` | CSS | 4 | Clean | Keep |  | No change |
| Role tabs and call button ×6 | `.exp button .cta` | CSS | 4 | Clear | Keep |  | No change |

### Blueprint (`blueprint`)

Markup: `scripts/worlds/places.mjs`. Average score 3.3. 0 pictures, about $0.00.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Exploded drawing | `.axo` | SVG | 3 | Simple slabs; add real detail and hatching | Refine |  | Done |
| Project wiring sheets ×7 | `.sch schematic()` | SVG from data | 4 | Accurate; keep the logic | Refine |  | No change |
| Title block | `.block` | HTML table | 3 | Too plain | Refine |  | Done |
| Sheet frame and grid ×2 | `.frame body` | CSS | 4 | Good | Keep |  | No change |
| Approval stamp | none yet | Missing | 2 | None | Refine |  | Done |
| Paper folds | `body` | Missing | 2 | None | Refine |  | Done |
| Heading lines ×2 | `h1::after` | CSS | 4 | Good | Keep |  | No change |
| Zoom slider | `input` | CSS | 4 | Works | Keep |  | No change |

### Terminal (`terminal`)
Batch six, 22 December 2026: painted and wired in. Files: `assets/art/terminal`. Style: `art/terminal/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/light.mjs`. Average score 3.9. 1 picture, about $0.27.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Glass and scan lines | `.crt body` | CSS | 3 | Hardly visible | Refine |  | Done |
| Screen curve and bezel | none yet | Missing | 2 | A page, not a screen | Combine | 1 at 4K | Done |
| Text banner | `pre` | Text art | 4 | Stays real text | Keep |  | No change |
| Prompt, brackets, tree lines ×7 | `.cmd::before h3::before li::before` | Text | 5 | Perfect | Keep |  | No change |
| Buttons ×8 | `.quick button` | CSS | 4 | Good | Keep |  | No change |
| Amber mode | `body.amber` | CSS | 4 | Good | Keep |  | No change |
| Command field and tags ×22 | `#command .work-meta::before .work-meta::after .subtitle::before` | Text | 5 | Right | Keep |  | No change |

### Kanban (`kanban`)
Batch six, 22 December 2026: painted and wired in. Files: `assets/art/kanban`. Style: `art/kanban/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/places.mjs`. Average score 3.7. 0 pictures, about $0.00.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Background | `body` | CSS gradient | 3 | Busy at the lower end | Refine |  | Done |
| Cards and labels ×14 | `.board-card .lab` | CSS | 4 | Right | Keep |  | No change |
| Portrait | `.hello .portrait` | Photo | 4 | Good | Keep |  | No change |
| Menus ×7 | `select` | Browser | 4 | Accessible | Keep |  | No change |
| Drag states | `.lifting .drag-over` | CSS | 3 | Subtle | Refine |  | Done |
| Reset button, career and skill cards ×13 | `.kbar button .job .skill-group` | CSS | 4 | Right | Keep |  | No change |

### Studio (`studio`)

Markup: `scripts/worlds/places.mjs`. Average score 4.3. 0 pictures, about $0.00.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Portrait | `header .portrait` | Photo | 4 | Good; finer black and white tone | Refine |  | Done |
| Type and rules | `.works` | CSS | 5 | The design is the type | Keep |  | No change |
| Spotlight state | `.spotlit` | CSS | 4 | Good | Keep |  | No change |
| Next project button | `.world-nav button` | CSS | 4 | Good | Keep |  | No change |

### Dashboard (`dashboard`)
Batch six, 22 December 2026: painted and wired in. Files: `assets/art/dashboard`. Style: `art/dashboard/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/modern.mjs`. Average score 3.8. 0 pictures, about $0.00.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Charts ×2 | `.gantt .bars` | CSS | 4 | Honest and clear | Keep |  | No change |
| Side menu icons ×5 | `.rail nav` | Missing | 3 | Small line icons would help | Refine |  | Done |
| Portrait | `.who .portrait` | Photo | 4 | Fine | Keep |  | No change |
| Cards ×6 | `.card` | CSS | 4 | Right | Keep |  | No change |
| Compact and résumé buttons ×2 | `.top button .resume` | CSS | 4 | Good | Keep |  | No change |

### Scientific (`scientific`)
Batch six, 22 December 2026: painted and wired in. Files: `assets/art/scientific`. Style: `art/scientific/STYLE.md`. Rows marked "No change" were looked at again and left as they are.

Markup: `scripts/worlds/modern.mjs`. Average score 4.0. 0 pictures, about $0.00.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Figure 1 | `figure svg` | SVG | 3 | Very basic for a paper | Refine |  | Done |
| Sticky notes ×2 | `.note` | CSS | 4 | Good | Keep |  | No change |
| Numbering, table, references ×6 | `h2::before li::before` | CSS counters | 5 | Excellent | Keep |  | No change |
| Sheet | `.sheet` | CSS | 4 | Right | Keep |  | No change |
| Annotation button | `.world-nav button` | CSS | 4 | Good | Keep |  | No change |

### Swiss (`swiss`)

Markup: `scripts/worlds/modern.mjs`. Average score 4.3. 0 pictures, about $0.00.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Arcs | `.arcs` | SVG | 4 | Strong; name crosses the arc slightly low in contrast | Refine |  | Done |
| Grid overlay | `.grid-overlay` | CSS | 4 | Works | Keep |  | No change |
| Type and rules | `.works` | CSS | 5 | The design is the type | Keep |  | No change |
| Grid button | `.world-nav button` | CSS | 4 | Good | Keep |  | No change |

### Minimal (`minimal`)

Markup: `scripts/worlds/modern.mjs`. Average score 4.3. 0 pictures, about $0.00.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Portrait | `.minimal-about .portrait` | Photo | 4 | Right | Keep |  | No change |
| Lines and rows ×13 | `.row .line` | CSS | 5 | Restraint is the design | Keep |  | No change |
| Focus button | `.world-nav button` | CSS | 4 | Good | Keep |  | No change |

## Shared pieces

### Home page, theme picker, favicon

Markup: `scripts/home.mjs, assets/js/template-switcher.js`. Average score 3.2. 1 picture, about $0.19.

| Element | Where it is defined | How it is made now | Score | Problem or note | Decision | Pictures | Status |
|---|---|---|---|---|---|---|---|
| Theme previews ×50 | `assets/previews .grid img .routes img` | Screenshots | 4 | Retake for every changed theme | Refine |  | Done |
| Hand-drawn loop | `.lucky svg` | SVG | 4 | Stretches on wide screens | Refine |  | Done |
| Choice window and close ×2 | `.choice .close` | HTML | 4 | Close is a text character | Refine |  | Done |
| Filters ×11 | `.filters button` | CSS | 4 | Good | Keep |  | No change |
| Header photo | `.who img` | Photo | 4 | Good | Keep |  | No change |
| Picker button icon | `.launch` | SVG | 3 | Generic grid | Refine |  | Done |
| Picker panel, search, close ×3 | `template-switcher.js` | CSS | 4 | Good; close matches the home page | Refine |  | Done |
| Favicon | `assets/favicon.svg` | SVG | 2 | "KT" lines do not read at 16 px | Refine |  | Done |
| Social sharing picture | none yet | Missing | 1 | Links share with no picture | Paint | 1 at 2K | Done |
| Arrow, download, external link, close ×4 | `resume() visit() links()` | Text characters | 2 | Different in every font | Refine |  | Done |
