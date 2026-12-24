/*
 * MTG Card Scanner landing page: every picture on the page, in one place.
 *
 * To replace an image, put the new file in mtg-card-scanner/assets/ and change
 * its path below (or overwrite the file with one of the same name). This list
 * wins over the paths written in index.html.
 *
 * A slot with { en: ..., pt: ... } shows a different file per language.
 * Leave a slot as "" to hide that picture.
 *
 * The screens are real captures of the Android app (720 px wide WebP), with the
 * ad strip at the bottom cut off. Please don't add Wizards of the Coast logos or
 * mana symbols of your own here: their Fan Content Policy doesn't allow it.
 */
window.MTG_IMAGES = {
  // Small logo at the top left (square)
  logo: "assets/icon-192.png",

  // Store badges (official artwork from Google and Apple; normally leave as is)
  playBadge:     { en: "assets/badges/google-play-en.png", pt: "assets/badges/google-play-pt.png" },
  appStoreBadge: { en: "assets/badges/app-store-en.svg",   pt: "assets/badges/app-store-pt.svg" },

  // The phone at the top (whole screen, 9:20): scanning, then the card found.
  // The green beam in index.html lines up with the scan line in scanCamera; if
  // you swap that picture, adjust --y in the .stage rules.
  scanCamera: { en: "assets/screens/scan-en.webp", pt: "assets/screens/scan-pt.webp" },
  scanFound: { en: "assets/screens/found-en.webp", pt: "assets/screens/found-pt.webp" },

  // "From the table to your deck"
  screenDeck: { en: "assets/screens/deck-en.webp", pt: "assets/screens/deck-pt.webp" },
  screenCard: { en: "assets/screens/card-en.webp", pt: "assets/screens/card-pt.webp" },

  // "Look up any card"
  screenSearch: { en: "assets/screens/search-en.webp", pt: "assets/screens/search-pt.webp" },
  screenSet: { en: "assets/screens/set-en.webp", pt: "assets/screens/set-pt.webp" },

  // QR code shown to computer visitors (opens this page with ?src=qr)
  qr: "assets/qr.svg"
};
