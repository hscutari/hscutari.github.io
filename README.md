# appconfig

Public developer website for Henrique Scutari's Android and iOS apps, served by GitHub Pages.

- `app-ads.txt` – AdMob authorized sellers file. Must stay at the site root.
- `leonida-guide/` – Leonida Guide landing page (unofficial GTA 6 guide), with its own privacy page. Pictures are set on each `<img>` in `index.html`: `src` for English, `data-pt` for Portuguese. Visit counting is off until the ID is set in `leonida-guide/analytics.js`.
- `pokescan/` – PokeScan landing page (store links, QR code; also the App Store support URL, so keep the contact email on it).
- `pokescan/support/` – PokeScan help and FAQ.
- `pokescan/assets/` – landing page images, clip and QR code.
- `pokescan/images.js` – **the list of every picture on the landing page.** To swap one, drop the new file in `pokescan/assets/` and change its path there (or overwrite the file with one of the same name). Slots can have a separate file for English and Portuguese. The WhatsApp/social preview image is `pokescan/assets/og.png` (1200 × 630), set in the page's `og:image` tag, since link previews don't run scripts.
- `pokescan/analytics.js` – visit and button counting with Google Analytics for Firebase, behind a consent question. Put the web app Measurement ID in `POKESCAN_FIREBASE_MEASUREMENT_ID`; while it is empty nothing is loaded or sent. Add `data-track="name"` to any new button to count it.
- `pokescan/privacy/` – PokeScan privacy policy (Android and iOS).

Everything here is public. Never commit keys, keystores, google-services.json or passwords.
