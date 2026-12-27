# Charlene Lee — Portfolio (minimal rebuild)

A plain HTML/CSS/JS version of [charlenelee.ca](https://charlenelee.ca), moved off Framer.
It has the same content as before in a quieter layout, loosely based on rachelchen.tech
(left index, serif headlines, project captions) and brianyang.ca (lowercase nav, lots of white space).

No build step, no framework, no dependencies.

## Run it locally

**Option A, VS Code (recommended)**
1. Open this folder in VS Code (`File → Open Folder…`).
2. Install the recommended **Live Server** extension when VS Code prompts you. It's listed in `.vscode/extensions.json`.
3. Right-click `index.html` → **Open with Live Server**. The page reloads every time you save.

**Option B, terminal**

```bash
cd charlene-portfolio
python3 -m http.server 5500
```

Then open http://localhost:5500.

## Files

```
index.html          Works grid
rbc.html, cxc.html, tactic.html, melo.html, polar.html, sweet-dreams.html
                    One page per project (same template)
archive.html        Archive: sticky left index + Visual Design / Film / Traditional Art
about.html          About: intro + portraits, experience, awards, photos
assets/css/style.css  All styles. Design tokens are at the top in :root
assets/js/main.js     Fade-in on scroll, archive index highlight, studio carousel
assets/img/           Images (see the warning below)
.vscode/              Live Server + Figma extension recommendations
```

## The template (use this for everything)

Two kinds of page, both from the Figma page **Website NEW**:

- **"You" pages** (`index.html`, `about.html`), frame 84:109: the sticky left column holds the doodle, bio and
  PREV / CURRENT. 50px margins.
- **"Document" pages** (every project page, `archive.html`), frame 94:15: the left column holds "< Back" and a list of
  the page's sections. The section you're reading lights up as you scroll. Content sits in a 750px column. 70px margins.

WORKS / ARCHIVE / ABOUT sits on top of every page, and a small footer has Email · LinkedIn · Resume. White
background, Inter 13px / 20.8px, ink `#232323`, muted `#9a9995`.

**Project page structure** (copy any project page, e.g. `melo.html`):
1. Cover (750 × 290). It has `view-transition-name: cover-<id>`, matching its card on the home page.
2. Title (Inter Semi Bold 32px) with Role / Timeline / Tools / Collaborators beside it.
3. Sections, each `<section class="sec" id="…">` with a grey `<h2>` label and text: Overview, Research, The Problem,
   Design Decisions, Final Delivery, Considerations, Takeaways. Add matching `<a href="#id">` links to the left column's
   list.
4. Image layouts, as in the Figma: `.row.r2` (two 365px), `.row.r3` (three 237px), `.row.r1` (full 750px), and `.split`
   (text and image side by side). Grey `.ph` boxes mark where an image goes; replace each with
   `<figure class="shot"><img src="…" alt="…"></figure>`.
5. **Next project**, looping RBC → CxC → TACTIC → melo → Polar → sweet dreams → RBC.

**To add a project:** copy `melo.html`, change the text, cover and `cover-<id>` name, add its card to the grid in
`index.html` (with the same `cover-<id>`), and point the previous project's "Next project" at it.

**Moving between pages** is pure CSS (`@view-transition` near the end of `style.css`). In Chrome, Edge and Safari 18.2+
the nav holds still, the left column eases between "you" and the section list, the content crossfades with a small
lift, and a project's cover grows from its card into the top of its page. Other browsers get a soft fade-in.

**Hover effects:** doodle (c · l · l hop, the eyes blink, "charlene / lotus / lee" appears; tap on phones), cards (cover
zooms, the others dim, an arrow appears), nav hairline, section list, images zoom slightly, footer and "Next project"
arrows.

**RBC video:** save the "pmx-global-search-loop" video as `assets/video/rbc-global-search.mp4` and the RBC page plays it.

**Placeholders:** yellow `<span class="todo">[…]</span>` text and grey `.ph` boxes are still to fill. Search for `todo`
and `class="ph`.

## Handwriting font + glitch headline

`assets/fonts/charlene-hand.woff2` ("Charlene Hand") is built from Charlene's own lettering in Figma: **a c e h l n o r
s t u**, capital **C** and **L**, and **·**. Letters not drawn yet fall back to *Gochi Hand* (Google Fonts), so any
text still renders. To add letters: draw them in Figma in the same pen as "charlene · lotus · lee", and they can be
added to the font the same way.

**Glitch headline** (home page, `h1[data-glitch]`): hovering a letter makes it and its two neighbours on each side
flicker through symbols, land in the handwriting for 2–3 seconds, then glitch back to Inter. Each letter's width is
locked so the sentence never jumps; screen readers read the plain sentence. Timing is in `assets/js/main.js`
(`scramble(c, 7)`, the `2200 + …` hold).

**Doodle → mark:** on home and About the brand is the doodle; on project pages and Archive it's the small c·l·l mark.
Both carry `view-transition-name: brand`, so navigating morphs one into the other.

## Design tokens (also handy for Figma variables)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#fafaf8` | page background |
| `--surface` | `#f2f1ee` | image placeholders, rationale box |
| `--ink` | `#232323` | headings, primary text |
| `--ink-2` | `#555552` | body text |
| `--muted` | `#9a9995` | captions, labels |
| `--line` | `#e7e6e2` | hairlines |
| `--accent` | `#d0613a` | active index dot, link hover |
| `--font-grotesk` | Alte Haas Grotesk → Inter Tight | home tagline |
| `--font-serif` | Instrument Serif | archive/about headlines |
| `--font-sans` | Inter 400/500 | everything else |
| `--max` | 1120px | content width |

To restyle the whole site, change these values. Every page uses the same stylesheet.

## ⚠️ Before you publish: TODO list

0. **Home page.** The covers for **CxC AI Hackathon** and **Game Design** are placeholders.
   Add `assets/img/cxc.png` and `assets/img/game-design.png`, then swap each `<div class="thumb is-empty">` for an `<img>`
   like the melo card. Also fill in Game Design's category and year, and each card's `href`.
   RBC is deliberately not clickable ("coming soon"). Change its `<div class="work-card is-soon">` to an `<a>` when it's ready.
   **Font:** the tagline uses *Alte Haas Grotesk* from your Figma. It's free but not on Google Fonts.
   Download it and put `AlteHaasGroteskRegular.ttf` in `assets/fonts/`. Until then the tagline uses Inter Tight.

1. **Swap in the full-resolution images.** The live site couldn't be reached from where this was built,
   so every image in `assets/img/` was cropped from the screenshots in your Figma file.
   They're low resolution and will look soft on retina screens. Export the originals and overwrite them
   **with the same filenames**. No HTML changes are needed.
2. **Missing images.** These are grey boxes for now. Add the files and replace each
   `<div class="placeholder">` with an `<img>`:
   - `convocation-tv.png` (WUSA, Convocation TV screen animation)
   - `cxc-posts.png` (UW Data Science, CxC 2026 Instagram posts)
   - `branding-mockups.png` (Client Branding, pouch + notebook mockups)
3. **Resume.** Put your PDF at `assets/resume.pdf`.
4. **Email + LinkedIn.** Search for `you@example.com` and `your-handle` (they appear once per page in the footer).
5. **Case study links.** On `index.html` the melo / Polar / sweet dreams cards link to `#`.
   Point them at the case study pages once you've rebuilt them. You can copy `archive.html` as a starting layout.
6. **Film links.** In `archive.html` each `<a class="video" href="#">` needs its YouTube/Vimeo URL.
7. **Studio Pieces.** Only *Anchored* was visible in the screenshots. Copy the `.slide` block for each other piece
   and the ‹ › arrows will work automatically.
8. **Photo strip** (about page). Only 6 photos were visible. Add more `<img>` tags to `.film-strip`.
9. **Check the copy.** Text was transcribed from screenshots. Two typos from the original were kept as they were:
   "with with care" (about intro) and "colour pallet" (Logo Design). The Experience/Awards lists were split
   across two screenshots, so check that no row is missing.

## Next step: Figma MCP

With the Figma MCP server connected in Claude Code, you can:
- **Code → Figma:** ask Claude to push `index.html` / `about.html` into your *Portfolio-27* file as editable frames.
- **Figma → code:** design a change in Figma, then share the frame link and ask Claude to update the HTML/CSS to match.
- Turn the token table above into Figma variables so both sides stay in sync.

## Hosting later

Any static host works: drag the folder onto Netlify, or push it to GitHub and enable GitHub Pages or Vercel.
Then point `charlenelee.ca` at it in your domain's DNS settings.
