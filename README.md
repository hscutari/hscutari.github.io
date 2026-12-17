# appconfig

Public developer website for Henrique Scutari's Android and iOS apps, served by GitHub Pages.

- `app-ads.txt` – AdMob authorized sellers file. Must stay at the site root.
- `pokescan/` – PokeScan landing page (store links, QR code; also the App Store support URL, so keep the contact email on it).
- `pokescan/support/` – PokeScan help and FAQ.
- `pokescan/assets/` – landing page images, clip and QR code.
- `pokescan/images.js` – **the list of every picture on the landing page.** To swap one, drop the new file in `pokescan/assets/` and change its path there (or overwrite the file with one of the same name). Slots can have a separate file for English and Portuguese. The WhatsApp/social preview image is `pokescan/assets/og.png` (1200 × 630), set in the page's `og:image` tag, since link previews don't run scripts.
- `pokescan/privacy/` – PokeScan privacy policy (Android and iOS).

Everything here is public. Never commit keys, keystores, google-services.json or passwords.
