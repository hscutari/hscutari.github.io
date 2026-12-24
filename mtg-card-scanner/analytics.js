/*
 * MTG Card Scanner landing page: visit and button counting with Google
 * Analytics for Firebase, behind a consent question.
 *
 * THE ONE SETTING: the Measurement ID ("G-XXXXXXXXXX"). While it is "" nothing
 * is loaded, no consent question is shown and nothing is sent anywhere.
 *
 * It is the same ID as in pokescan/analytics.js: all app pages
 * on this site share one Firebase web app, and reports tell them apart by page
 * path (/mtg-card-scanner/).
 */
window.MTG_FIREBASE_MEASUREMENT_ID = "G-G0E8X4EQZ3";

/*
 * How it works once the ID is set:
 *  - Nothing is loaded from Google until the visitor taps "Allow". "No thanks"
 *    sends nothing. The choice is kept in this browser, for this page only, and
 *    "Privacy choices" in the footer asks again.
 *  - After "Allow": one page_view. ?src=<channel> (the QR code uses ?src=qr) is
 *    reported as utm_source=<channel>, utm_medium=web, utm_campaign=landing:
 *    the same values the page puts in the Google Play install referrer.
 *  - Each tap on an element with data-track="name" is sent as "landing_click"
 *    with button=<name>, page_lang and src.
 *  - Ads features are off: no Google signals, no ad personalisation.
 */
(function () {
  var ID = (window.MTG_FIREBASE_MEASUREMENT_ID || "").trim();
  var KEY = "mtg_analytics_consent"; // "granted" | "denied"
  if (!/^G-[A-Z0-9]+$/.test(ID)) {         // empty or not a valid ID: do nothing
    window.MTG_ANALYTICS = { ask: function () {}, relabel: function () {} };
    return;
  }

  var TXT = {
    en: { q: "Can we count your visit? We use Google Analytics for Firebase to see how many people open this page and which buttons they tap. It is never used for ads.",
          yes: "Allow", no: "No thanks", more: "Website privacy" },
    pt: { q: "Podemos contar sua visita? Usamos o Google Analytics para Firebase para saber quantas pessoas abrem esta página e quais botões tocam. Nunca é usado para anúncios.",
          yes: "Permitir", no: "Não, obrigado", more: "Privacidade do site" }
  };
  function lang() { return /^pt/i.test(document.documentElement.lang) ? "pt" : "en"; }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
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
    bar.innerHTML = '<p></p><div class="consent-actions"><a href="privacy/"></a>' +
      '<button type="button" data-c="denied"></button><button type="button" data-c="granted"></button></div>';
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

  window.MTG_ANALYTICS = { ask: ask, relabel: function () { if (bar) ask(); } };
  document.documentElement.classList.add("has-analytics");
  var c = get();
  if (c === "granted") start();
  else if (c !== "denied") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ask); else ask();
  }
})();
