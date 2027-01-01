# Midnight Wishes — New Year 2028

A responsive Midnight Gold New Year landing page with a live countdown, layered 3D gold year lettering, a colorful canvas fireworks show, optional browser-generated celebration audio, an editable personalized greeting card, WhatsApp sharing, and a personal portrait in the gallery. Midnight Dark is the site's only theme.

## Requirements

- Node.js 18 or later

## Install and run

```powershell
npm install
npm start
```

Open `http://localhost:3000`. During development, `npm run dev` restarts the server when files change.

## Deploy on Vercel

Import `bijaykumarceh-dev/happy-new-year` from GitHub and keep the project root as the Root Directory. Vercel detects the Express app from `server.js`; no build command or output directory is needed. Deploy from the Vercel dashboard. If Git integration is enabled, pushes to the configured production branch deploy automatically.

## Features

- Click **LAUNCH FIREWORKS 🎆** for coordinated chrysanthemum, peony, ring, willow, star, and multicolor bursts with rocket trails, air resistance, gravity, glow, and fading sparks.
- The Canvas 2D simulation adjusts particle counts, pixel ratio, and frame rate for device capability, pauses when the tab is hidden, and lowers particle counts for reduced-motion preferences and lower-power devices.
- Turn on **Sound** in the header to hear the browser-generated launch whoosh, firework pops and booms, celebration tones, and spoken “Happy New Year!” when launching a sequence. Sound is off by default; effects use Web Audio and the greeting uses the browser's speech engine.
- Create, edit, regenerate, copy, and share a personalized New Year wish through WhatsApp.
- The gallery uses `public/images/newyear.png` and the portrait at `public/images/profile.png`; replace either file to customize the images.
- The Express server only serves website assets with security headers. There is no comment form, email integration, SMTP configuration, or email submission endpoint.

## Tests

```powershell
npm test
```

Tests cover static page and portrait delivery, client asset delivery, and confirm the removed email endpoint is no longer available.
