# hugo-theme-gnome

A space-gnome network Hugo theme with 16-bit pixel art, a fixed nebula frame background, a bottom-aligned mission console and network constellation scene, and a centered single content column. Open section layout with sentence-case typography, an all-OpenMono type system (OpenMono Kinky for body text, OpenMono Condensed for display, Open Mono for code), stamp-style link backgrounds, tabbed interactive panels, the Tokyo Night palette (Tokyo Night Day for light mode), original pixel-art scenes and sprites, and light, dark, and auto themes. Built for a personal site that is a consulting front page, resume, and blog in one.

Standard Hugo only. Plain CSS, one small script for the theme toggle, and no asset build pipeline.

## Quick Start

```bash
hugo new site mysite
cd mysite
git submodule add https://github.com/on3iropolos/hugo-theme-gnome.git themes/gnome
echo "theme: gnome" >> hugo.yaml
hugo server
```

Open http://localhost:1313 to view the site.

## Configuration

```yaml
baseURL: https://example.com/
languageCode: en-us
title: Gnome Network
theme: gnome

menus:
  main:
    - name: engagements
      url: /engagements/
    - name: resume
      url: /resume/
    - name: writing
      url: /posts/
    - name: about
      url: /about/

params:
  description: Short description used in metadata and social cards.
  tagline: Forward Architect
  author: Your Name
  role: Your Name · Forward Architect
  email: you@example.com
  github: https://github.com/yourname
  linkedin: https://www.linkedin.com/in/yourname/
  featured_image: /images/social-card.png
```

### Theme Params

| Param | Description | Default |
|-------|-------------|---------|
| `description` | Site description for metadata and social cards | - |
| `tagline` | Appended to the home page `<title>` | - |
| `author` | Author name in metadata, footer, and JSON-LD | Site title |
| `role` | Eyebrow above the home page title | - |
| `email` | Primary call to action on the home page and in the footer | - |
| `github` | GitHub profile link in the footer | - |
| `linkedin` | LinkedIn profile link in the footer | - |
| `featured_image` | Default Open Graph and Twitter image | - |
| `google_verify` | Google site verification token | - |
| `bing_verify` | Bing site verification token | - |

## Content

- **Home** (`content/_index.md`): `title` is the hero headline, `role` overrides the eyebrow, and `lede` is the hero paragraph.
- **Engagements** (`content/engagements/*.md`): child pages with `summary`, `fit`, `icon`, and `weight` front matter are rendered inline on the single `/engagements/` page, not as separate pages. Set `build: { render: never }` on each child page so Hugo only generates the single page; home cards link to `#anchor` sections. Icons live in `static/gnome/img/` and include `icon-cloud.svg`, `icon-spark.svg`, `icon-gear.svg`, `icon-lantern.svg`, and `icon-mushroom.svg`.
- **Writing** (`content/posts/`): paginated list and article pages. Use a `summary` front matter field for list text.
- **Resume** and **About**: regular section pages rendered as prose.

## Typography and Interactive Elements

- **OpenMono Kinky** (SIL Open Font License) is the body face for copy, UI labels, navigation, and prose.
- **OpenMono Cond** (SIL Open Font License) is used for display headings, buttons, titles, and brand text.
- **Open Mono** (SIL Open Font License) is used for inline code and code blocks; all fonts are self-hosted with metric-matched local fallbacks.
- Prose links use a solid stamp-style background with a contrasting ink color; navigation, band links, footer links, and copy buttons use the same highlight language on hover and focus.
- The contact panel switches between an `email` tab and an `agent` tab using a small accessible `components.js` script; the agent tab includes a copyable prompt.
- Content sits in a centered single column over the fixed space backdrop. Sections flow openly with generous negative space instead of card grids or ruled panels. Headings use natural sentence case with minimal capitals.
- Font license files live in `static/gnome/fonts/`.

## Pixel Art

Original pixel art in `static/gnome/img/`:

- `space-nebula.svg`, `space-nebula-day.svg` — 320x180 (640x360 output) fixed nebula frame with swirling teal, purple, magenta, and amber ribbons, stars, and a quiet dark center for content
- `space-bottom.svg`, `space-bottom-day.svg` — 640x170 (1280x340 output) bottom-aligned space scene: mission console and space gnome operator in the center, with ringed planets, satellites, radio towers, glowing network nodes, and cable constellations on both sides
- `gnome-mark.svg`, `favicon.svg` — 32x32 space gnome head mark and icon
- `gnome-walk.svg` — 16x16 footer sprite
- `gnome-404.svg` — space gnome 404 scene
- `icon-cloud.svg`, `icon-spark.svg`, `icon-gear.svg`, `icon-lantern.svg`, `icon-mushroom.svg` — 32x32 (64px output) engagement and section sprites
- `under-construction.gif`, `under-construction.png` — animated 288x32 pixel banner at the top of every page (static frame for reduced motion)

Pixel art is rendered at integer scale with `image-rendering: pixelated`. The hero animation uses CSS `steps()` and stops under `prefers-reduced-motion`.

## License

MIT — See LICENSE file.
