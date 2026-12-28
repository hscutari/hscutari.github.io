/*
 * PokeScan landing page: visit and button counting with Google Analytics for
 * Firebase (Firebase project "HScutari - Apps", web app "PokeScan landing page").
 *
 * THE ONE SETTING: the web app's Measurement ID ("G-XXXXXXXXXX"), from
 * Firebase console > Project settings > Your apps > PokeScan landing page.
 * While it is "" nothing is loaded, no consent question is shown and nothing
 * is sent anywhere.
 */
window.POKESCAN_FIREBASE_MEASUREMENT_ID = "G-G0E8X4EQZ3";

/*
 * How it works once the ID is set:
 *  - The visitor sees a short question (English or Portuguese) and nothing is
 *    loaded from Google until they tap "Allow" (Google's "basic consent mode").
 *    "No thanks" sends nothing. The choice is kept in this browser, and the
 *    "Privacy choices" link in the footer asks again.
 *  - After "Allow": one page_view. If the link had ?src=<channel> (for example
 *    the QR code's ?src=qr), it is reported as utm_source=<channel>,
 *    utm_medium=web, utm_campaign=landing: the same values the page puts in the
 *    Google Play install referrer. Without ?src= Analytics uses the real referrer.
 *  - Each tap on an element with data-track="name" in index.html is sent as the
 *    event "landing_click" with button=<name> (play, appstore, appstore_soon,
 *    lang_en, lang_pt, logo, support, privacy, email), page_lang and src.
 *  - Visitors in South Korea are asked nothing and nothing is loaded, as in the app. The page
 *    can't know the country, so the browser's time zone and languages decide: one sign is enough.
 *  - Ads features are off: no Google signals, no ad personalisation.
 */
(function () {
  var ID = (window.POKESCAN_FIREBASE_MEASUREMENT_ID || "").trim();
  var KEY = "pokescan_analytics_consent_2"; // "granted" | "denied"
  // The first question did not say that Google uses the data too: its "No thanks" still counts,
  // its "Allow" is asked again.
  var OLD_KEY = "pokescan_analytics_consent";
  function inSouthKorea() {
    var zone = "";
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
    var langs = [].concat(navigator.languages || navigator.language || []);
    return /^(Asia\/Seoul|ROK)$/.test(zone) ||
      langs.some(function (l) { return /^ko\b|-KR\b/i.test(l); });
  }
  if (!/^G-[A-Z0-9]+$/.test(ID) || inSouthKorea()) { // no valid ID, or South Korea: do nothing
    window.POKESCAN_ANALYTICS = { ask: function () {}, relabel: function () {} };
    return;
  }

  var TXT = {
    en: { q: "Can we count your visit? We use Google Analytics for Firebase to see how many people open this page and which buttons they tap. Google also uses this data to improve its own products and services, including its advertising services. Your internet address may also reach the Google Ads account linked to our statistics.",
          yes: "Allow", no: "No thanks", more: "Privacy policy" },
    pt: { q: "Podemos contar sua visita? Usamos o Google Analytics para Firebase para saber quantas pessoas abrem esta página e quais botões tocam. O Google também usa esses dados para melhorar os próprios produtos e serviços, incluindo os de publicidade. Seu endereço de internet também pode chegar à conta do Google Ads vinculada às nossas estatísticas.",
          yes: "Permitir", no: "Não, obrigado", more: "Política de privacidade" }
  };
  function lang() { return /^pt/i.test(document.documentElement.lang) ? "pt" : "en"; }
  function get() { try { return localStorage.getItem(KEY) || (localStorage.getItem(OLD_KEY) === "denied" ? "denied" : null); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function src() {
    var q = new URLSearchParams(location.search);
    return (q.get("src") || "").replace(/[^\w.-]/g, "").slice(0, 40);
  }

  var started = false;
  function start() {
    if (started) return; started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag("js", new Date());
    var cfg = { allow_google_signals: false, allow_ad_personalization_signals: false };
    var s = src(), u = new URL(location.href);
    if (s && !u.searchParams.has("utm_source")) {
      u.searchParams.set("utm_source", s);
      u.searchParams.set("utm_medium", "web");
      u.searchParams.set("utm_campaign", "landing");
      cfg.page_location = u.toString();
    }
    gtag("config", ID, cfg);
    var el = document.createElement("script");
    el.async = true;
    el.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ID);
    document.head.appendChild(el);
  }

  document.addEventListener("click", function (e) {
    if (!started) return;
    var el = e.target.closest && e.target.closest("[data-track]");
    if (!el) return;
    gtag("event", "landing_click", {
      button: el.getAttribute("data-track"),
      page_lang: lang(),
      src: src() || "(none)"
    });
  }, true);

  var bar = null;
  function hide() { if (bar) { bar.remove(); bar = null; } }
  function ask() {
    hide();
    var t = TXT[lang()];
    bar = document.createElement("div");
    bar.className = "consent";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", t.q.split("?")[0] + "?");
    bar.innerHTML = '<p></p><div class="consent-actions"><a href="privacy/#website"></a>' +
      '<button type="button" data-c="denied"></button><button type="button" data-c="granted" class="primary"></button></div>';
    bar.querySelector("p").textContent = t.q;
    bar.querySelector("a").textContent = t.more;
    bar.querySelector('[data-c="denied"]').textContent = t.no;
    bar.querySelector('[data-c="granted"]').textContent = t.yes;
    bar.addEventListener("click", function (e) {
      var c = e.target.getAttribute && e.target.getAttribute("data-c");
      if (!c) return;
      set(c); hide();
      if (c === "granted") start();
      else if (started) location.reload(); // stop counting in this tab too
    });
    document.body.appendChild(bar);
  }

  window.POKESCAN_ANALYTICS = { ask: ask, relabel: function () { if (bar) ask(); } };
  document.documentElement.classList.add("has-analytics");
  var c = get();
  if (c === "granted") start();
  else if (c !== "denied") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ask); else ask();
  }
})();
