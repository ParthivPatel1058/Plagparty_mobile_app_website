# PLAGPARTY Website — Codebase

PLAGPARTY Android download website. Tagline: "Less feed. More friends."

## Live
https://plagpartysolutions.vercel.app (Vercel project `plagpartysolutions`, deploys on every push to `main`).

## Structure
- `index.html` — the page (CSS and JS inline). No build step.
- `assets/` — images, `three.min.js` (3D hero) and `peek-blob.js`: the PLAGPARTY
  app's Home "Peek Blob", bundled from `src/components/ui/peek-blob.tsx` in the app repo.
- SEO: `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, `assets/og-image.png`,
  JSON-LD in the page head, and the Google Search Console file `googleb9d4403174c476ab.html`.

## What's inside
- 3D toy-world entry with chunky PLAGPARTY letters and a drivable car
- Helix ribbon hero: "LESS FEED. / MORE FRIENDS." with 12 feature cards
- Edge-blur marquee, dock navigation, rotating text, aurora/silk sections
- 12 high-graphic feature cards (Party Rooms, Plag Guy AI, Ultra Vision,
  Whiteboard, Party Jam, Games, Werewolf, Suit Up, AR Filters, No Feed,
  Invite Link, Private & Safe)
- Green Party Garden section, liquid-particle Plag Guy, aurora band
- Download section, Why PLAGPARTY, launch-list footer with 3D Plag Guy
  whose red bucket hat drops / tips / tosses on tap
- Phone-optimised: sticky Get the App bar, big tap targets, lazy effects

## Brand
- Colours: black #111111, bucket-hat red #E63946, patch yellow #FFC21F,
  cream #FFF6E9, teal #14B8A6 (accent only)
- Plag Guy: black sphere, red bucket hat with yellow patch,
  plain white oval eyes (NO pupils), white moustache
- Web App button: https://plagpartysocial.vercel.app

## Known TODOs / honest limits
- Android button downloads the APK from this repo's latest GitHub Release:
  https://github.com/ParthivPatel1058/Plagparty_mobile_app_website/releases/latest/download/PLAGPARTY.apk
  To ship a new build, attach it to a new release under the same name
  (PLAGPARTY.apk). Swap for the Play Store link when the listing is live.
- Suit Up is "Coming soon" — do not present it as live.
- Launch-list form is preview only; it stores no email.
- No fake user counts, ratings or reviews anywhere. Keep it that way.
