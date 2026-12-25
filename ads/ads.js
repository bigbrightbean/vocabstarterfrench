/* =============================================================================
   VOCAB TAP — ADS  (ads/ads.js)  —  FRENCH
   Runs the ad sliders: header (top), mid (results page, shown 3 times), bottom (footer).
   You only need to change the settings in PART A. Leave PART B alone.

   FOLDERS (next to index.html):
     ads/ads.js                      <- this file
     ads/header/adheader1.jpeg ... adheader10.jpeg  + adheader_advertisewus.jpeg
     ads/mid/admid1.jpeg       ... admid10.jpeg     + admid_advertisewus.jpeg
     ads/bottom/adbottom1.jpeg ... adbottom10.jpeg  + adbottom_advertisewus.jpeg

   - Any file type works: jpeg, jpg, png, gif, webp, avif, svg, mp4, webm.
     Just keep the name (adheader3) and change the ending (.png, .gif, .mp4 ...).
   - If a slide has no file, the "advertise with us" picture shows instead.
   - To change an ad: replace the file with the same name. Done.
   ============================================================================= */

/* =========================== PART A: SETTINGS =========================== */

// 1) Where each ad goes when tapped (opens in a new tab).  FRENCH VERSION
//    One line per picture, named the same as the picture file (without the ending).
//    "..._advertisewus" = link for a slide still showing the "advertise with us" picture.
//    "..._default"      = link used when a line in that slider is left "".
const AD_LINKS = {
  // ----- HEADER (top) -----
  adheader_default:       "https://bigbrightbean.github.io/vocabhubfrench/",   // used by any header line below left ""
  adheader1:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adheader2:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adheader3:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adheader4:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adheader5:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adheader6:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adheader7:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adheader8:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adheader9:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adheader10:             "https://bigbrightbean.github.io/vocabhubfrench/",
  adheader_advertisewus:  "https://bigbrightbean.github.io/vocabhubfrench/",

  // ----- MID (results page) -----
  admid_default:          "https://bigbrightbean.github.io/vocabhubfrench/",   // used by any mid line below left ""
  admid1:                 "https://bigbrightbean.github.io/vocabhubfrench/",
  admid2:                 "https://bigbrightbean.github.io/vocabhubfrench/",
  admid3:                 "https://bigbrightbean.github.io/vocabhubfrench/",
  admid4:                 "https://bigbrightbean.github.io/vocabhubfrench/",
  admid5:                 "https://bigbrightbean.github.io/vocabhubfrench/",
  admid6:                 "https://bigbrightbean.github.io/vocabhubfrench/",
  admid7:                 "https://bigbrightbean.github.io/vocabhubfrench/",
  admid8:                 "https://bigbrightbean.github.io/vocabhubfrench/",
  admid9:                 "https://bigbrightbean.github.io/vocabhubfrench/",
  admid10:                "https://bigbrightbean.github.io/vocabhubfrench/",
  admid_advertisewus:     "https://bigbrightbean.github.io/vocabhubfrench/",

  // ----- BOTTOM (footer) -----
  adbottom_default:       "https://bigbrightbean.github.io/vocabhubfrench/",   // used by any bottom line below left ""
  adbottom1:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adbottom2:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adbottom3:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adbottom4:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adbottom5:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adbottom6:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adbottom7:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adbottom8:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adbottom9:              "https://bigbrightbean.github.io/vocabhubfrench/",
  adbottom10:             "https://bigbrightbean.github.io/vocabhubfrench/",
  adbottom_advertisewus:  "https://bigbrightbean.github.io/vocabhubfrench/"
};

// 3) Number of slides in each slider.
const AD_SLIDE_COUNT = 10;

// 4) Time each slide stays on screen (1000 = 1 second).
const AD_SPEED_MS = { header: 4000, mid: 4600, bottom: 4500 };

// 5) How the picture fills the ad box:
//    "cover"   = fills the whole box (a picture with a different shape gets its edges cut)
//    "contain" = always shows the whole picture (may leave empty bars)
const AD_FIT = "cover";

// 6) File types the app looks for, in this order.
const AD_FILE_TYPES = ["jpeg", "jpg", "png", "gif", "webp", "avif", "svg", "mp4", "webm"];

// 7) Shape of each ad box (width / height). The box keeps this shape on every
//    screen size, so a picture with the same shape shows in full with no cropping.
//    header: 4 / 1  -> make pictures 640 x 160 px (or 1280 x 320, 2048 x 512)
//    mid and bottom: 16 / 9 -> make pictures 640 x 360 px (or 1280 x 720, 1344 x 756)
const AD_SHAPE = { header: "4 / 1", mid: "16 / 9", bottom: "16 / 9" };

// 8) Show the app's small "AD" badge on top of sponsor pictures?
//    false = hide it when a picture is showing (use this if pictures already say "Sponsored")
//    true  = always show it
const AD_SHOW_BADGE_ON_PICTURES = true;

/* ====================== PART B: DO NOT CHANGE BELOW ====================== */
(function () {
  "use strict";

  const LINKS = AD_LINKS;
  const VERSION = (typeof ADS_VERSION !== "undefined") ? String(ADS_VERSION) : "1";
  const VIDEO_TYPES = ["mp4", "webm", "ogg", "mov"];

  const SLOTS = {
    header: {
      viewportId: "ad-viewport", trackId: "ad-track", dotsId: "ad-dots",
      folder: "ads/header/", prefix: "adheader",
      fallbacks: ["adheader_advertisewus"]
    },
    mid: {
      viewportId: "ad-mid-viewport", trackId: "ad-mid-track", dotsId: "ad-mid-dots",
      folder: "ads/mid/", prefix: "admid",
      fallbacks: ["admid_advertisewus", "dmid_advertisewus"]
    },
    bottom: {
      viewportId: "ad-bottom-viewport", trackId: "ad-bottom-track", dotsId: "ad-bottom-dots",
      folder: "ads/bottom/", prefix: "adbottom",
      fallbacks: ["adbottom_advertisewus"]
    }
  };

  // The mid ad shows in 3 places on the results page (same pictures + links in all 3):
  //   after the results box · after Incorrect Words · after Complete Wordlist
  const MID_COPIES = [
    { viewportId: "ad-mid2-viewport", trackId: "ad-mid2-track", dotsId: "ad-mid2-dots" },
    { viewportId: "ad-mid-viewport",  trackId: "ad-mid-track",  dotsId: "ad-mid-dots" },
    { viewportId: "ad-mid3-viewport", trackId: "ad-mid3-track", dotsId: "ad-mid3-dots" }
  ];

  // ---------- styles for the ad sliders ----------
  const css = `
    .ad-carousel-wrap { width: 100%; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .ad-viewport { width: 100%; max-width: 100%; aspect-ratio: ${AD_SHAPE.header}; border-radius: 16px; overflow: hidden; background-color: var(--bg-card);
      border: 1.5px dashed var(--border-subtle); position: relative; touch-action: pan-y; }
    .ad-viewport.has-media { border-style: solid; }
    ${AD_SHOW_BADGE_ON_PICTURES ? '' : '.ad-viewport.has-media .ad-badge { display: none; }'}
    .ad-viewport-bottom { aspect-ratio: ${AD_SHAPE.bottom}; }
    #ad-mid-viewport, .ad-viewport-mid { aspect-ratio: ${AD_SHAPE.mid}; }
    .ad-track { display: flex; width: 100%; height: 100%; transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); will-change: transform; }
    .ad-slide { flex: 0 0 100%; width: 100%; height: 100%; position: relative; user-select: none; }
    .ad-link { display: flex; width: 100%; height: 100%; align-items: center; justify-content: center; text-decoration: none; color: inherit; }
    .ad-media { width: 100%; height: 100%; object-fit: ${AD_FIT}; display: block; pointer-events: none; }
    .ad-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
      padding: 8px 14px; font-size: 12px; font-weight: 700; color: var(--text-primary); }
    .ad-empty small { font-size: 10px; font-weight: 500; color: var(--text-muted); margin-top: 3px; }
    .ad-badge { position: absolute; top: 6px; right: 8px; font-size: 9px; font-weight: 700; letter-spacing: 0.06em;
      text-transform: uppercase; padding: 1px 6px; border-radius: 9999px; background-color: var(--bg-elevated);
      color: var(--text-muted); border: 1px solid var(--border-subtle); z-index: 2; pointer-events: none; }
    .ad-dots { display: flex; align-items: center; justify-content: center; gap: 6px; }
    .ad-dot { width: 7px; height: 7px; padding: 0; border-radius: 9999px; border: none; background-color: var(--border-subtle);
      cursor: pointer; transition: all 0.2s ease; }
    .ad-dot.active { width: 18px; background-color: var(--accent); }
  `;
  const styleEl = document.createElement("style");
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  // ---------- find the right file for a slide (any file type) ----------
  const foundCache = {};
  function fileUrl(folder, name, ext) {
    return folder + name + "." + ext + "?v=" + encodeURIComponent(VERSION);
  }
  function testFile(url, ext) {
    return new Promise((resolve) => {
      if (VIDEO_TYPES.indexOf(ext) !== -1) {
        const v = document.createElement("video");
        v.preload = "metadata";
        v.muted = true;
        v.onloadedmetadata = () => resolve(true);
        v.onerror = () => resolve(false);
        v.src = url;
      } else {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
      }
    });
  }
  async function findFile(folder, names) {
    const key = "adfile|" + VERSION + "|" + folder + names.join(",");
    if (foundCache[key] !== undefined) return foundCache[key];
    try {
      const saved = sessionStorage.getItem(key);
      if (saved) return (foundCache[key] = saved === "none" ? null : JSON.parse(saved));
    } catch (e) {}
    let result = null;
    for (const name of names) {
      for (const ext of AD_FILE_TYPES) {
        const url = fileUrl(folder, name, ext);
        // eslint-disable-next-line no-await-in-loop
        if (await testFile(url, ext)) { result = { url: url, ext: ext }; break; }
      }
      if (result) break;
    }
    foundCache[key] = result;
    try { sessionStorage.setItem(key, result ? JSON.stringify(result) : "none"); } catch (e) {}
    return result;
  }

  function mediaHtml(file, altText) {
    if (VIDEO_TYPES.indexOf(file.ext) !== -1) {
      return '<video class="ad-media" src="' + file.url + '" autoplay muted loop playsinline></video>';
    }
    return '<img class="ad-media" src="' + file.url + '" alt="' + altText + '" loading="lazy" draggable="false">';
  }

  function cleanLink(v) { return v && String(v).trim() ? String(v).trim() : ""; }
  function defaultLink(slotName) {
    return cleanLink(LINKS["ad" + slotName + "_default"]) || "#";
  }
  function advertiseLink(slotName) {
    return cleanLink(LINKS["ad" + slotName + "_advertisewus"]) || defaultLink(slotName);
  }
  function linkFor(slotName, i) {
    return cleanLink(LINKS["ad" + slotName + (i + 1)]) || defaultLink(slotName);
  }

  // ---------- build one slider ----------
  function buildSlider(slotName, ids) {
    const slot = Object.assign({}, SLOTS[slotName], ids || {});
    const viewport = document.getElementById(slot.viewportId);
    const track = document.getElementById(slot.trackId);
    const dots = document.getElementById(slot.dotsId);
    if (!viewport || !track || !dots) return;

    const count = AD_SLIDE_COUNT;
    let current = 0;
    let timer = null;
    let touchStartX = 0;
    let justSwiped = false;

    track.innerHTML = "";
    dots.innerHTML = "";

    for (let i = 0; i < count; i++) {
      const slide = document.createElement("div");
      slide.className = "ad-slide";
      const a = document.createElement("a");
      a.className = "ad-link";
      a.href = linkFor(slotName, i);
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", "Sponsor " + (i + 1));
      a.innerHTML = '<div class="ad-empty">Advertise with us<small>Ad ' + (i + 1) + ' / ' + count + '</small></div>';
      a.addEventListener("click", (e) => {
        if (justSwiped) { e.preventDefault(); return; }
        if (typeof window.trackEvent === "function") window.trackEvent("ad-click", slotName + "-" + (i + 1));
      });
      slide.appendChild(a);
      track.appendChild(slide);

      // Load this slide's file (or the "advertise with us" picture)
      findFile(slot.folder, [slot.prefix + (i + 1)]).then((file) => {
        if (file) return file;
        a.href = advertiseLink(slotName);   // no sponsor picture yet -> "advertise with us" link
        return findFile(slot.folder, slot.fallbacks);
      }).then((file) => {
        if (!file) return;
        a.innerHTML = mediaHtml(file, "Sponsor " + (i + 1));
        viewport.classList.add("has-media");
      });

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "ad-dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Show ad " + (i + 1));
      dot.addEventListener("click", () => { goTo(i); startTimer(); });
      dots.appendChild(dot);
    }

    function goTo(index) {
      current = index;
      track.style.transform = "translateX(-" + (current * 100) + "%)";
      dots.querySelectorAll(".ad-dot").forEach((d, idx) => d.classList.toggle("active", idx === current));
    }
    function startTimer() {
      clearInterval(timer);
      timer = setInterval(() => goTo((current + 1) % count), AD_SPEED_MS[slotName] || 4500);
    }

    viewport.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
      clearInterval(timer);
    }, { passive: true });
    viewport.addEventListener("touchend", (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 36) {
        justSwiped = true;
        setTimeout(() => { justSwiped = false; }, 400);
        goTo(diff > 0 ? (current + 1) % count : (current - 1 + count) % count);
      }
      startTimer();
    }, { passive: true });

    startTimer();
  }

  function init() {
    buildSlider("header");
    MID_COPIES.forEach((ids) => buildSlider("mid", ids));
    buildSlider("bottom");
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
