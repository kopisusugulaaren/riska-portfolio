# Cardly — Digital Business Card

> Concept project by Riska Nanda Istiqomah — part of my front-end portfolio.

## Overview
A responsive digital business card with photo, name, title, company, phone, email, website and three social links. The Save Contact button generates and downloads a vCard (.vcf) so visitors can add the contact to their phone in one tap.

## Features
- Mobile-first card layout
- Tap-to-call, tap-to-email links
- Save Contact button builds a vCard 3.0 file in the browser
- Share button uses the native share sheet on phones, or copies the link

## Files
- `index.html` — the card
- `style.css` — styles
- `script.js` — vCard and share logic (`CONTACT` holds the details)

## How to run
Open `index.html` in a browser (double-click works).

## Customising
Update the text in `index.html` and the `CONTACT` object in `script.js`. Replace the initials circle with an `<img class="photo">` to use a real photo. The person and details are fictional.

## Tech
Plain HTML, CSS and JavaScript. No frameworks, no build step, no external libraries (Google Fonts only).
