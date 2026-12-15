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

Every page is built from the same shell, taken from the Figma frame **Website NEW → Work (node 84:109)**:
a sticky 250px left column (doodle, bio, PREV / CURRENT), WORKS / ARCHIVE / ABOUT on top, the page content on the
right, and a footer with Email · LinkedIn · Resume. 50px margins, white background, Inter 13px, ink `#232323`,
muted `#9a9995`. The left column and nav are identical on every page; only `<main class="content">` changes.

**Pages**
- `index.html`: the works grid (2 columns, 20px gaps, 510 × 323 covers). Each card is `<a class="card" href="melo.html">`
  with a cover and a caption: description on the left, project name on the right.
- One page per project: `rbc.html`, `cxc.html`, `tactic.html`, `melo.html`, `polar.html`, `sweet-dreams.html`. Each has
  ← Works, a kicker, the title, the cover, a meta row (`dl.pp-meta`), sections (`section.pp-sec`: label left, text
  right), and a **Next project** link. The order loops: RBC → CxC → TACTIC → melo → Polar → sweet dreams → RBC.
- `archive.html`, `about.html`: their existing content inside the same shell.

**To add a project:** copy `melo.html`, change the text and cover, and give the cover a new
`view-transition-name: cover-yourproject` on both the page and its card in `index.html`. Then add the card to the grid
and point the previous project's "Next project" at the new page.

**Moving between pages** is pure CSS (`@view-transition` near the end of `style.css`). In Chrome, Edge and Safari 18.2+,
the left column and nav stay perfectly still, the content crossfades with a small lift, and a project's cover grows from
its card into the top of its page (and shrinks back with the browser's back button). The match comes from the same
`view-transition-name` on both pages. Other browsers get a soft fade-in.

**Hover effects**
- Doodle: c · l · l hop one after another, the eyes blink, and "charlene / lotus / lee" appears (tap on phones).
- Cards: the cover zooms slightly, the other cards dim, and an arrow appears after the description.
- Nav: a hairline slides in under the hovered and current page. Footer links nudge ↗. "Next project": the arrow slides on.

**RBC video:** the RBC cover is a still from the Figma template. Export the "pmx-global-search-loop" video and save it as
`assets/video/rbc-global-search.mp4`; the RBC page then plays it (muted, looping) with the still as its poster.

**Placeholders:** yellow highlighted `<span class="todo">[…]</span>` text is still to be written. Search for `todo`.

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
