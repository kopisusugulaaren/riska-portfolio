# Keys & Notes — WordPress Theme for a Piano Studio

> Concept project by Riska Nanda Istiqomah — part of my front-end portfolio. All companies, people and data are fictional.

## Overview
A custom WordPress theme that refreshes a piano teacher's old page-builder site: clear hierarchy, one main call to action, visible prices and a mobile-friendly layout.

## Features
- Front page: hero, lesson plans, teacher bio, FAQ and booking call to action
- Hero text and booking link editable in **Appearance → Customize → Home page**
- Primary menu location with a sensible fallback
- All output escaped and translatable (`esc_html__`, text domain `keys-and-notes`)
- `preview/before.html` recreates the old site for comparison

## Files
- `theme/keys-and-notes/` — the theme (`style.css`, `functions.php`, `header.php`, `footer.php`, `front-page.php`, `index.php`, `assets/main.js`)
- `preview/index.html` — static preview of the front page
- `preview/before.html` — the site before the refresh

## How to run
1. Copy `theme/keys-and-notes` into `wp-content/themes/` of a WordPress site (for example a local site in Laragon or LocalWP).
2. In WordPress go to **Appearance → Themes** and activate **Keys & Notes**.
3. Go to **Settings → Reading**, choose *A static page* and set any page as the homepage so `front-page.php` is used.
4. Edit the hero text and booking link in **Appearance → Customize → Home page**.

To just look at the design, open `preview/index.html`.

## Tech
WordPress, PHP, CSS, JavaScript
