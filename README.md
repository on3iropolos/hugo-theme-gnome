# hugo-theme-gnome

An editorial field-manual Hugo theme with a 16-bit gnome mascot. Man-page structure, monospace typography, the Tokyo Night palette (Tokyo Night Day for light mode), original pixel-art sprites, and light, dark, and auto themes. Built for a personal site that is a consulting front page, resume, and blog in one.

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
- **Engagements** (`content/engagements/*.md`): pages with `summary`, `fit`, `icon`, and `weight` front matter. Icons live in `static/gnome/img/` and include `icon-cloud.svg`, `icon-spark.svg`, `icon-gear.svg`, `icon-lantern.svg`, and `icon-mushroom.svg`.
- **Writing** (`content/posts/`): paginated list and article pages. Use a `summary` front matter field for list text.
- **Resume** and **About**: regular section pages rendered as prose.

## Pixel Art

Original sprites in `static/gnome/img/`:

- `gnome-hero-sheet.svg` — three-frame 32x32 sprite sheet for the hero lantern animation
- `gnome-mark.svg`, `favicon.svg` — gnome head mark and site icon
- `gnome-walk.svg` — footer sprite
- `gnome-404.svg` — lost gnome scene
- `icon-cloud.svg`, `icon-spark.svg`, `icon-gear.svg`, `icon-lantern.svg`, `icon-mushroom.svg` — 16x16 engagement and section icons

Sprites are rendered at integer scale with `image-rendering: pixelated`. The hero animation uses CSS `steps()` and stops under `prefers-reduced-motion`.

## License

MIT — See LICENSE file.
