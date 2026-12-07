# Themeswitch — Light / Dark / System Toggle

> Concept project by Riska Nanda Istiqomah — part of my front-end portfolio.

## Overview
A drop-in theme toggle with three options. System follows the device theme and updates live. The choice is remembered on the next visit, and every toggle on the page (and in other open tabs) stays in sync.

## Features
- Light, Dark and System modes
- Choice saved in `localStorage`
- Live update when the operating system theme changes
- Several toggles per page stay in sync, plus cross-tab sync
- Two styles: segmented control and compact icon menu for a top bar
- Keyboard support (arrow keys, Escape) and ARIA roles
- Small inline script prevents a flash of the wrong theme

## Files
- `themeswitch.js` — the reusable script
- `themeswitch.css` — toggle styles
- `index.html` — demo page

## How to run
Open `index.html` in a browser (double-click works).

## Customising
Add `<div data-themeswitch="segmented"></div>` or `<div data-themeswitch="menu"></div>` anywhere, include `themeswitch.css` and `themeswitch.js`, and style your site with `[data-theme="dark"]` selectors. Listen for the `themeswitch:change` event if other code needs to react.

## Tech
Plain HTML, CSS and JavaScript. No frameworks, no build step, no external libraries (Google Fonts only).
