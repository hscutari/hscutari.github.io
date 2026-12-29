# appconfig

Public developer website for Henrique Scutari's Android and iOS apps, served by GitHub Pages.

- `app-ads.txt` – AdMob authorized sellers file. Must stay at the site root.
- `pokescan/` – PokeScan landing page (store links, QR code; also the App Store support URL, so keep the contact email on it).
- `pokescan/support/` – PokeScan help and FAQ.
- `pokescan/assets/` – landing page images, clip and QR code.
- `pokescan/images.js` – **the list of every picture on the landing page.** To swap one, drop the new file in `pokescan/assets/` and change its path there (or overwrite the file with one of the same name). Slots can have a separate file for English and Portuguese. The WhatsApp/social preview image is `pokescan/assets/og.png` (1200 × 630), set in the page's `og:image` tag, since link previews don't run scripts.
- `pokescan/analytics.js` – visit and button counting with Google Analytics for Firebase, behind a consent question. Put the web app Measurement ID in `POKESCAN_FIREBASE_MEASUREMENT_ID`; while it is empty nothing is loaded or sent. Add `data-track="name"` to any new button to count it.
- `pokescan/privacy/` – PokeScan privacy policy (Android and iOS).
- `mtg-card-scanner/` – MTG Card Scanner landing page. Pictures and screenshots are listed in its `images.js`. Visit counting (`analytics.js`) shares the PokeScan page's Measurement ID and asks for consent; reports tell the pages apart by page path.
- `mtg-card-scanner/app-privacy/` – MTG Card Scanner app privacy policy (Android and iOS). The app and its store pages link here, so keep the address. `mtg-card-scanner/privacy/` covers the web page only.
- `grandline/` – Grandline landing page in English; `grandline/pt/` is the same page in Portuguese. Change both together, including the app details for Google (the `application/ld+json` block). They share `grandline/assets/page.css`. No scripts, cookies or visit counting. `grandline/privacy/` and `grandline/support/` are the app's own pages, linked from Google Play.

Everything here is public. Never commit keys, keystores, google-services.json or passwords.
