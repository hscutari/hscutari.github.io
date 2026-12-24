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
 * The cards are original drawings. Please don't use Wizards of the Coast logos
 * or mana symbols here: their Fan Content Policy doesn't allow it.
 */
window.MTG_IMAGES = {
  // Small logo at the top left (square)
  logo: "assets/icon-192.png",

  // Store badges (official artwork from Google and Apple; normally leave as is)
  playBadge:     { en: "assets/badges/google-play-en.png", pt: "assets/badges/google-play-pt.png" },
  appStoreBadge: { en: "assets/badges/app-store-en.svg",   pt: "assets/badges/app-store-pt.svg" },

  // The card under the scan beam (portrait 5:7)
  heroCard: "assets/cards/peak.svg",

  // The five cards fanned out in the deck section, left to right (portrait 5:7)
  deckCard1: "assets/cards/keep.svg",
  deckCard2: "assets/cards/tide.svg",
  deckCard3: "assets/cards/vale.svg",
  deckCard4: "assets/cards/peak.svg",
  deckCard5: "assets/cards/grove.svg",

  // "See it in the app" (portrait phone screenshots). The section stays hidden
  // while this list is empty. One entry looks like this:
  //   { en: "assets/shot-1-en.jpg", pt: "assets/shot-1-pt.jpg",
  //     alt: { en: "What it shows", pt: "O que mostra" } },
  screenshots: [
  ],

  // QR code shown to computer visitors (opens this page with ?src=qr)
  qr: "assets/qr.svg"
};
