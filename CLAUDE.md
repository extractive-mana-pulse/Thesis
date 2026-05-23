# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project type

Pure static site — no build tool, no package manager, no transpilation. Open any `.html` file directly in a browser to preview it. There are no lint, build, or test commands.

## Design system

All design tokens live in `:root` inside `css/style.css`. Work from those variables; do not hardcode colors or font stacks anywhere.

Key variables:
- Colors: `--paper` (cream bg), `--ink` (near-black), `--oxblood` (accent red), `--gold` / `--gold-soft` (highlight)
- Fonts: `--font-display` (Cormorant Garamond, headings), `--font-body` (Source Serif 4, prose), `--font-mono` (JetBrains Mono, code/labels)
- Layout: `--measure` (68ch, max prose width), `--max-page` (1280px, outer container), `--content-pad` (fluid horizontal padding)

## Page structure

Every page shares the same header (`<header class="site-header">`) and footer (`<footer class="site-footer">`). The active nav link carries `class="active"` on the `<a>` tag — update this per page.

Page-specific CSS goes in a `<style>` block inside `<head>`, not in `css/style.css`. The shared stylesheet stays layout/component-level only.

All pages load `css/style.css` and `js/script.js` via relative paths from the root.

## Scroll animation

Any element with class `reveal` starts invisible (`opacity:0; transform:translateY(20px)`) and becomes visible when it scrolls into view. `js/script.js` uses `IntersectionObserver` to add `is-visible`. Add `.reveal` to any new section-level element that should animate in.

## Chapter pages

Chapter pages (`chapter-1.html` through `chapter-4.html`) all use `.reading-shell` (two-column: sticky `.toc-sidebar` + `.reading-main`). The ToC sidebar collapses on narrow viewports. `js/script.js` auto-highlights the active ToC link based on scroll position.

Standard elements inside `.reading-main`:
- `.pull-quote` — bordered italic callout
- `.data-table` — styled table with dark header
- `.table-caption` / `.figure-caption` — gold left-border captions
- `pre` / `code` — dark background code blocks

## Content and thesis facts

**Real thesis title:** "Development of a Mobile Application for Monitoring and Control of Vehicle Systems". Use this title in `<title>` tags, headings, and meta descriptions — not the informal subtitle "Real-Time Vehicle Monitoring via OBD-II & Android".

**Author:** Mukhammadamin S. **Faculty:** Information and Communication Engineering.

Test vehicle label is "Car" (not "Test Platform"). Test vehicle: Chevrolet Nexia 3, Delphi MT80 ECM, ISO 15765-4 CAN 500 kbps. Key measured results: −75% UART overhead (PP 0C: 9,600 → 38,400 bps), −75% NO DATA latency (PP 0E: 800 → 200 ms), ~3 Hz RPM polling rate. These numbers are used across multiple pages — keep them consistent.

## Dashboard phone mockup

The phone frame in `dashboard.html` is styled as a **Google Pixel 10**: squared corners (border-radius 22px body / 14px screen), pill punch-hole camera (`.phone-pill`, 64×14px centered at top), power button (`::before` right side), volume rocker (`::after` left side), charcoal body (`#1c1c1f`). Do not revert to the notch/teardrop style or the high corner-radius (40px) that was used previously.

## About page social icons

The contact icons in `about.html` use inline SVG with BEM modifier classes: `.contact-icon--email` (red tint), `.contact-icon--github` (light gray, GitHub mark SVG), `.contact-icon--linkedin` (blue tint, LinkedIn mark SVG). Do not replace with text characters or icon font classes.

## Assets

`assets/MSc_Thesis.docx` is the downloadable thesis document. The file is referenced from `about.html` and `index.html` but not included in the repository — it must be placed there manually before publishing.
