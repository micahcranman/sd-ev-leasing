# San Diego EV Leasing

Static lease-to-own vehicle site for Micah's EV fleet (BMW i4, Ford Mach-E, 2x Tesla Model 3).
Hosted on GitHub Pages. Lead form + direct contact.

## Structure
- `index.html` — single-page site
- `style.css` / `script.js` — styling + gallery/form logic
- `images/` — web-optimized vehicle photos (mache, i4, tesla)

## Form backend
Form posts to a Formspree endpoint (see `action` in index.html). Submissions email
to the registered inbox with subject prefix `[FLEET LEAD]` for automated scanning.
