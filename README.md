# appconfig

Public developer website for Henrique Scutari's Android and iOS apps, served by GitHub Pages.

- `app-ads.txt` – AdMob authorized sellers file. Must stay at the site root.
- `pokescan/` – PokeScan landing page (store links, QR code; also the App Store support URL, so keep the contact email on it).
- `pokescan/support/` – PokeScan help and FAQ.
- `pokescan/quanto-vale-minha-carta-pokemon/` – Portuguese guide that answers "quanto vale minha carta Pokémon". It describes the live Android app, so check the list "Antes de usar o preço do app" after each app release (5.3.1 shows R$ before dollar prices on phones set to Brazil).
- `pokescan/assets/` – landing page images, clip and QR code.
- `pokescan/images.js` – **the list of every picture on the landing page.** To swap one, drop the new file in `pokescan/assets/` and change its path there (or overwrite the file with one of the same name). Slots can have a separate file for English and Portuguese. The WhatsApp/social preview image is `pokescan/assets/og.png` (1200 × 630), set in the page's `og:image` tag, since link previews don't run scripts.
- `pokescan/analytics.js` – visit and button counting with Google Analytics for Firebase, behind a consent question. Put the web app Measurement ID in `POKESCAN_FIREBASE_MEASUREMENT_ID`; while it is empty nothing is loaded or sent. Add `data-track="name"` to any new button to count it.
- `pokescan/privacy/` – PokeScan privacy policy (Android and iOS).
- `mtg-card-scanner/` – MTG Card Scanner landing page. Pictures and screenshots are listed in its `images.js`. Visit counting (`analytics.js`) shares the PokeScan page's Measurement ID and asks for consent; reports tell the pages apart by page path.
- `mtg-card-scanner/app-privacy/` – MTG Card Scanner app privacy policy (Android and iOS). The app and its store pages link here, so keep the address. `mtg-card-scanner/privacy/` covers the web page only.
- `duel-card-scanner/` – Duel Cards landing page in English, and `duel-card-scanner/pt/` in Portuguese. Two plain pages that share `assets/style.css`; change both when a fact changes, also in the app details (`application/ld+json`) at the top. No visit counting. `privacy/`, `support/` and `switches.json` beside it are used by the app: they are made in the app's own repository, so don't edit them here.

Everything here is public. Never commit keys, keystores, google-services.json or passwords.
