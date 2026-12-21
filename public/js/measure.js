/*
 * Conversion counter, browser side. Pairs with lib/conversion-events.js in the booking Worker.
 *
 * Sends COUNTS only: an event name from a fixed list, the page language, the page path, where on
 * the page the click was, and a channel label. No cookie, no visitor id, no form contents, no
 * referrer address. The channel label is worked out here from the referrer's site name and kept in
 * sessionStorage for the tab, so a later click can be attributed to how the visit began.
 *
 * It never delays navigation and never throws: if the request fails, nothing happens.
 * Respects Do Not Track and Global Privacy Control: with either set, nothing is sent.
 */
(function () {
  "use strict";
  var ENDPOINT = "https://plain-mode-42c4.rcushmaniii.workers.dev/event";
  var BOOKING = { "/en/book/": 1, "/es/reservar/": 1 };

  try {
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl === true) {
      window.nyetCount = function () {};
      return;
    }
  } catch (_) {}

  // Local builds and previews are not visitors.
  if (!/^(www\.)?nyenglishteacher\.com$/.test(location.hostname)) {
    window.nyetCount = function () {};
    return;
  }

  var path = location.pathname;
  var m = /^\/(en|es)\//.exec(path);
  if (!m) {
    window.nyetCount = function () {};
    return;
  }
  var lang = m[1];

  // Open any page with ?measure=test to check the counter in production: the rest of that
  // tab is labelled "test", which the read-out reports separately and never adds in.
  function channel() {
    try {
      if (/[?&]measure=test(&|$)/.test(location.search)) sessionStorage.setItem("nyet.ch", "test");
      var saved = sessionStorage.getItem("nyet.ch");
      if (saved) return saved;
    } catch (_) {}
    var ch = "direct";
    try {
      var q = location.search;
      if (/[?&](utm_source|utm_medium|utm_campaign|gclid|fbclid)=/.test(q)) ch = "campaign";
      else if (document.referrer) {
        var host = new URL(document.referrer).hostname.replace(/^www\./, "");
        if (/(^|\.)nyenglishteacher\.com$/.test(host)) ch = "internal";
        else if (/(^|\.)(google|bing|duckduckgo|yahoo|ecosia|brave|yandex|baidu)\./.test(host) || /(^|\.)(perplexity\.ai|chatgpt\.com|claude\.ai)$/.test(host)) ch = "search";
        else if (/(^|\.)(facebook|instagram|linkedin|twitter|x|t|youtube|tiktok|whatsapp|wa)\.(com|co|me)$/.test(host) || host === "l.facebook.com" || host === "lnkd.in") ch = "social";
        else ch = "referral";
      }
    } catch (_) {}
    try {
      sessionStorage.setItem("nyet.ch", ch);
    } catch (_) {}
    return ch;
  }

  function count(event, place) {
    try {
      var body = JSON.stringify({ e: event, l: lang, c: channel(), p: path, w: place || "page" });
      // text/plain and no credentials: a simple request, no preflight, no cookies.
      fetch(ENDPOINT, { method: "POST", body: body, keepalive: true, mode: "no-cors", credentials: "omit", headers: { "Content-Type": "text/plain" } }).catch(function () {});
    } catch (_) {}
  }
  window.nyetCount = count;

  function placeOf(el) {
    var marked = el.closest("[data-place]");
    if (marked) return marked.getAttribute("data-place");
    if (el.closest("header")) return "header";
    if (el.closest("footer")) return "footer";
    return "body";
  }

  if (BOOKING[path]) {
    count("booking_view");
    // The wizard announces a chosen date with this event; the first one is the start of a booking.
    var started = false;
    // The picker also selects a date by itself on load (detail.auto); that is not the visitor starting.
    document.addEventListener("dateSelected", function (ev) {
      if (started || (ev.detail && ev.detail.auto)) return;
      started = true;
      count("booking_started");
    });
    // booking_submitted is sent by the wizard itself, once the form is complete.
  }

  document.addEventListener(
    "click",
    function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
      if (!a) return;
      if (a.getAttribute("data-analytics-event") === "whatsapp_booking_clicked") return count("whatsapp_intent", placeOf(a));
      try {
        var to = new URL(a.href, location.href);
        if (to.hostname === location.hostname && BOOKING[to.pathname] && !BOOKING[path]) count("cta_click", placeOf(a));
      } catch (_) {}
    },
    true,
  );
})();
