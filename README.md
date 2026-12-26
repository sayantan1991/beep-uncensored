# Beep Uncensored — Rooftop Restaurant & Bar, Agra

A responsive, single-page website for **Beep Uncensored**, a rooftop restaurant & bar in Tajganj, Agra.

## Stack

- Plain HTML, CSS and vanilla JavaScript — no build step, no dependencies
- Google Fonts (Fraunces + Inter)
- Canvas sparkle animation, CSS gradients for all visuals
- Responsive down to 360 px, respects `prefers-reduced-motion`

## Project structure

```
beep-uncensored/
├── index.html          # all page markup + SEO meta + JSON-LD
├── css/
│   └── style.css       # full stylesheet
├── js/
│   ├── menu-data.js    # menu dishes, prices, tags (edit here)
│   └── main.js         # nav, tabs, slider, form, canvas
├── .gitignore
└── README.md
```

## Run locally

Just open `index.html` in a browser, or serve it:

```bash
# Python
python3 -m http.server 8080

# Node
npx serve .
```

Then visit http://localhost:8080

## Features

- Sticky glass navigation with active-section highlighting
- Animated hero with gold sparkle canvas and glow blobs
- Scrolling marquee band
- Story section with hand-drawn SVG Taj Mahal
- Tabbed menu (Starters / Mains / Bar & Cocktails / Desserts)
- Signature cocktail cards
- CSS-art gallery mosaic
- Weekly events grid
- Auto-rotating guest review slider with clickable dots
- Reservation form with validation → builds a pre-filled WhatsApp message
- Animated map band with Google Maps deep link
- Mobile hamburger menu, back-to-top button

## Things to update before going live

| What | Where |
|---|---|
| Menu items and prices | `js/menu-data.js` |
| WhatsApp number | `WHATSAPP_NUMBER` in `js/main.js` |
| Phone number | search `7466912000` in `index.html` |
| Instagram / Facebook URLs | `footer .socials` in `index.html` |
| Canonical URL + og:url | `<head>` in `index.html` |
| Gallery tiles | replace with real photos when available |

## Deploy

### GitHub Pages
1. Push this folder to a GitHub repository
2. Repo → **Settings → Pages**
3. Source: **Deploy from a branch** → `main` → `/ (root)`
4. Site goes live at `https://<username>.github.io/<repo>/`

### Netlify / Vercel
- Import the repo; no build command, publish directory `.`

## License

All content and code in this repository are for the Beep Uncensored brand.
