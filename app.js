"use strict";
// No network calls, no storage, no third parties. Three jobs: copy the prompt, drive the frame counter, wire the buy links from config.js.
(function () {
  var cfg = window.SITE || {};

  // 1. Buy links. An empty or non-https buyUrl leaves the checkout disabled instead of sending people to a dead link.
  var ok = typeof cfg.buyUrl === "string" && /^https:\/\/[^\s]+$/.test(cfg.buyUrl);
  document.querySelectorAll(".buy-link").forEach(function (a) {
    if (ok) { a.href = cfg.buyUrl; a.target = "_blank"; a.rel = "noopener noreferrer"; }
    else if (a.id === "buyMain") {
      a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); a.setAttribute("role", "link"); a.textContent = "Checkout opens soon";
      var n = document.getElementById("buyNote"); if (n) n.textContent = "The checkout link has not been added yet. Check back shortly.";
    }
  });
  if (cfg.contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.contactEmail)) {
    document.querySelectorAll(".contact-email").forEach(function (el) { el.textContent = cfg.contactEmail; el.href = "mailto:" + cfg.contactEmail; });
  }

  // 2. Copy the prompt.
  var btn = document.getElementById("copyPrompt"), box = document.getElementById("promptText"), st = document.getElementById("copyStatus");
  if (btn && box) btn.addEventListener("click", function () {
    var done = function (m) { st.textContent = m; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(box.innerText).then(function () { done("Copied. Paste it into Claude."); }, function () { sel(); });
    else sel();
    function sel() { var r = document.createRange(); r.selectNodeContents(box); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); done("Selected. Press Ctrl+C (or Cmd+C) to copy."); }
  });

  // 3. Frame counter and playhead follow the video. Reduced motion: no autoplay, the poster stays.
  var v = document.getElementById("heroVideo"), no = document.getElementById("frameNo"), ph = document.getElementById("playhead");
  if (v && no && ph) {
    var FPS = 24, TOTAL = 216, reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var tick = function () {
      var f = Math.min(TOTAL, Math.round(v.currentTime * FPS));
      no.textContent = String(f).padStart(4, "0");
      var w = ph.parentNode.clientWidth; ph.style.transform = "translateX(" + (f / TOTAL * (w - 2)).toFixed(1) + "px)";
      if (!v.paused) requestAnimationFrame(tick);
    };
    v.addEventListener("play", function () { requestAnimationFrame(tick); });
    v.addEventListener("seeked", tick);
    if (reduce) { v.controls = true; v.removeAttribute("loop"); }
    else { var p = v.play(); if (p && p.catch) p.catch(function () { v.controls = true; }); }
    document.addEventListener("visibilitychange", function () { if (document.hidden) v.pause(); else if (!reduce) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } });
  }
})();
