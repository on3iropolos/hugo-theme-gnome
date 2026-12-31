# Gnome Theme — Agent Guide

## Project

Hugo theme — editorial field manual with a 16-bit gnome mascot.

- **Repository**: github.com/on3iropolos/hugo-theme-gnome
- **License**: MIT

## Theme Structure

| Directory | Purpose |
|-----------|---------|
| `layouts/` | Hugo templates |
| `static/gnome/css/` | Plain CSS |
| `static/gnome/js/` | Theme toggle and tab/copy components |
| `static/gnome/fonts/` | Self-hosted OpenMono Kinky, OpenMono Cond, and Open Mono fonts with license |
| `static/gnome/img/` | Pixel-art SVG sprites |
| `archetypes/` | Content archetypes |

## Standards

- **Hugo Version**: 0.160.1+
- **Features**: Standard Hugo (no extended features required)
- **CSS**: Plain CSS, no preprocessing, custom properties for theme tokens
- **Sprites**: SVG pixel grids with `shape-rendering="crispEdges"`, integer scaling, `image-rendering: pixelated`
- **Motion**: CSS only, minimal, honor `prefers-reduced-motion`

## Development

Build against a site that uses the theme:

```bash
hugo server -D
```
