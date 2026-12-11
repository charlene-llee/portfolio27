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
index.html          Works: left column (intro + index) and the work grid
tactic.html         Case study: TACTIC (Game Design card on the home page)
archive.html        Archive: sticky left index + Visual Design / Film / Traditional Art
about.html          About: intro + portraits, experience, awards, photos
assets/css/style.css  All styles. Design tokens are at the top in :root
assets/js/main.js     Fade-in on scroll, archive index highlight, studio carousel
assets/img/           Images (see the warning below)
.vscode/              Live Server + Figma extension recommendations
```

## Home page layout (v2)

Left-anchored, two parts:

- **Left column** (`<aside class="side">`, fixed on desktop): c·l·l + nav, the hand-lettered name (each letter hops on
  hover), the typing tagline, a short bio, the project **index**, and at the bottom the doodle + info rows
  (Currently / Studying / live local time in Waterloo).
- **Right side** (`<main class="stage">`): filter tabs (All / Product / Visual / Game) on frosted glass, then the work
  grid in two staggered columns, then a short "Let's work together." footer.

**Adding or reordering projects:** each project appears twice in `index.html`: a row in the index list (`.dir-row`) and a
card in the grid (`.card`). Keep them in the same order, give both the same id (`data-target` on the row = `id` on the
card), and set `data-cat` to `product`, `visual` or `game` for the filters. The grid fills left, right, left… in the
order the cards are written. Each card's image shape is its `--ratio` (e.g. `16/9`). A project without a cover yet uses
a `type-card` (its name set large) instead of an image.

**Hover the index:** hovering a row spotlights its card (the others dim). On phones the index is hidden, because the grid
is right below.

**Typing tagline:** edit the phrases in `data-phrases="…"` (separated by `|`). **Doodle:** hover it to draw out c · l · l
(Figma 43:1623); on touch screens a tap toggles it.

**Other pages** (Archive, About, case studies) use a slim, left-aligned frosted bar: c·l·l, Work / Archive / About /
Resume, and "Let's connect →" on the right (its arrow tilts up on hover).

## Case studies

`tactic.html` is the template for case studies: the same top bar, footer and left "On this page" index as Archive,
then sections (`<section id="…" class="project">`) with an `h2`, text in `.prose`, fact grids in `dl.facts`,
tables in `table.cs-table`, and images in `.gallery`. Copy it to make melo / Polar / sweet dreams pages.

**Placeholders:** every `<span class="todo">[…]</span>` is something still to fill in. It shows as yellow highlighted
text on the page so you can't miss it; replace the whole span with your text. Grey boxes (`.placeholder`) are images
still to add: swap each for an `<img>`. Search the file for `todo` and `placeholder` to find them all.

TACTIC images come from the GBDA 302 Figma files: the end screen (`FinalBG`) and the early and restructured level maps.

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
