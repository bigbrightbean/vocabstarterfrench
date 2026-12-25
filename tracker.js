/* =============================================================================
   VOCAB TAP — VISITOR TRACKER  (tracker.js)
   Free visitor counts for a GitHub Pages site. Fill in PART A, leave PART B.

   OPTION 1 (recommended, free, no cookies, no cookie banner needed): GoatCounter
     1. Sign up at https://www.goatcounter.com  (pick a code, e.g. "bigbrightbean")
     2. Put that code below in GOATCOUNTER_CODE.
     3. See your stats at https://YOURCODE.goatcounter.com
        (visitors, pages, countries, devices, and the events below)
     One code can be used for every game: Korean, Italian, Malay, Spanish, German and Japanese show up as
     different pages (/vocabhubkorean/, /vocabhubitalian/, /vocabhubmalay/, /vocabhubspanish/, /vocabhubgerman/, /vocabhubrussian/).

   OPTION 2 (optional, free): Google Analytics 4 — shows live "active users now".
     1. Make a GA4 property at https://analytics.google.com
     2. Copy the Measurement ID (looks like G-XXXXXXXXXX) into GA4_MEASUREMENT_ID.
     Note: Google Analytics uses cookies, so some countries expect a cookie notice.

   Leave a setting as "" to switch that tracker off.
   ============================================================================= */

/* =========================== PART A: SETTINGS =========================== */
const GOATCOUNTER_CODE = "";     // e.g. "bigbrightbean"
const GA4_MEASUREMENT_ID = "";   // e.g. "G-ABC123XYZ9" (optional)
const TRACK_EVENTS = true;       // also count quiz starts, quiz finishes and ad taps

/* ====================== PART B: DO NOT CHANGE BELOW ====================== */
(function () {
  "use strict";

  const lang = ((typeof ACTIVE_LANGUAGE !== "undefined") ? ACTIVE_LANGUAGE : "unknown") + ((typeof ACTIVE_VERSION !== "undefined" && ACTIVE_VERSION !== "travel") ? "-" + ACTIVE_VERSION : "");
  const host = location.hostname;
  const isLocal = location.protocol === "file:" || host === "localhost" || host === "127.0.0.1" || host === "";
  const pending = [];

  // ----- GoatCounter -----
  if (GOATCOUNTER_CODE && !isLocal) {
    const gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    gc.setAttribute("data-goatcounter", "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");
    gc.onload = () => {
      while (pending.length) sendGoat(pending.shift());
    };
    document.head.appendChild(gc);
  }

  // ----- Google Analytics 4 -----
  if (GA4_MEASUREMENT_ID && !isLocal) {
    const ga = document.createElement("script");
    ga.async = true;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_MEASUREMENT_ID);
    document.head.appendChild(ga);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA4_MEASUREMENT_ID, { language_version: lang });
  }

  function sendGoat(ev) {
    if (window.goatcounter && typeof window.goatcounter.count === "function") {
      window.goatcounter.count({ path: ev.path, title: ev.title, event: true });
    } else {
      pending.push(ev);
    }
  }

  // Used by index.html and ads.js:  trackEvent("quiz-start", "it-imm-passport-control-100")
  window.trackEvent = function (name, detail) {
    if (!TRACK_EVENTS || isLocal) return;
    const path = (lang + "-" + name + (detail ? "-" + detail : "")).replace(/^\/+/, "").slice(0, 200);
    if (GOATCOUNTER_CODE) sendGoat({ path: path, title: name });
    if (GA4_MEASUREMENT_ID && typeof window.gtag === "function") {
      window.gtag("event", name.replace(/-/g, "_"), { detail: detail || "", language_version: lang });
    }
  };
})();
