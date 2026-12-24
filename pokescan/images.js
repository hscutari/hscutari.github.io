/*
 * PokeScan landing page: every picture on the page, in one place.
 *
 * To replace an image:
 *   1. Put the new file in pokescan/assets/ (PNG, JPG, WebP, SVG or GIF all work).
 *   2. Change its path below. Keep the quotes.
 *   Or simply overwrite the existing file with one of the same name.
 *
 * A slot with { en: ..., pt: ... } shows a different file per language.
 * A slot with a single path uses that file in both languages.
 * Paths are relative to pokescan/ (so "assets/x.png" is pokescan/assets/x.png).
 * Leave a card slot as "" to hide that card.
 */
window.POKESCAN_IMAGES = {
  // Small logo next to "PokeScan" at the top left (square, about 192 x 192)
  logo: "assets/icon-192.png",

  // Store badges (official artwork from Google and Apple; normally leave as is)
  playBadge: {
    en: "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png",
    pt: "https://play.google.com/intl/en_us/badges/static/images/badges/pt-br_badge_web_generic.png"
  },
  // Apple's official black badge, stored with the page (Apple's old badge
  // badge link at tools.applemarketingtools.com showed as broken in Dec 2026).
  appStoreBadge: {
    en: "assets/badges/app-store-en.svg",
    pt: "assets/badges/app-store-pt.svg"
  },

  // Animation inside the phone in the hero (MP4, portrait 9:16, about 540 x 960)
  heroVideo:  { en: "assets/scanner-en.mp4", pt: "assets/scanner-pt.mp4" },
  // Still picture shown before the video plays, and when motion is turned off (9:16)
  heroPoster: { en: "assets/poster-en.jpg", pt: "assets/poster-pt.jpg" },

  // The four cards fanned around the phone. Any format works. Best: portrait
  // 5:7 (for example 250 x 350 or 500 x 700). Other shapes are trimmed to fit,
  // never stretched, and corners are rounded automatically.
  cardTopLeft:     "assets/card-tide-pup.svg",
  cardTopRight:    "assets/card-sprout-hog.svg",
  cardBottomLeft:  "assets/card-volt-jelly.svg",
  cardBottomRight: "assets/rayquaza.jpeg",

  // Small pictures on top of the three feature boxes (square, about 128 x 128)
  feature1: "assets/creatures/ember-fox.svg",
  feature2: "assets/creatures/tide-pup.svg",
  feature3: "assets/creatures/volt-jelly.svg",

  // "See it in the app" screenshots (portrait 9:16, about 540 x 960)
  screenshot1: { en: "assets/shot-en-US-phone-01.jpg", pt: "assets/shot-pt-BR-phone-01.jpg" },
  screenshot2: { en: "assets/shot-en-US-phone-02.jpg", pt: "assets/shot-pt-BR-phone-02.jpg" },

  // QR code shown to desktop visitors (square)
  qr: "assets/qr.png"
};
