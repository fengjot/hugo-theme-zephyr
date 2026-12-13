// Prose images — a quiet ink wash while a file is still on its way, and an ink note when it never
// arrives. The wash waits a beat so a fast image never flashes a placeholder, and only arms for
// frames actually in view, so below-fold lazy images reserve nothing. The note is rendered hidden at
// build time, so without JS the browser still falls back to the alt text.
(function () {
  var frames = [].slice.call(document.querySelectorAll(".img-frame"));
  if (!frames.length) return;
  var GRACE = 180;

  frames.forEach(function (frame) {
    var img = frame.querySelector("img"), lost = frame.querySelector(".img-frame__lost");
    if (!img || !lost) return;
    var timer = null, io = null;

    function settle() {
      clearTimeout(timer);
      frame.classList.remove("is-loading");
      if (io) { io.disconnect(); io = null; }
    }
    function fail() { settle(); img.hidden = true; lost.hidden = false; }

    if (img.complete) {
      // This module is deferred, so an image may already have landed or failed before we listen.
      if (img.naturalWidth === 0) fail();
      return;
    }
    img.addEventListener("load", settle, { once: true });
    img.addEventListener("error", fail, { once: true });

    function arm() {
      if (io) { io.disconnect(); io = null; }
      timer = setTimeout(function () { frame.classList.add("is-loading"); }, GRACE);
    }
    if (!("IntersectionObserver" in window)) { arm(); return; }
    io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) arm();
    }, { rootMargin: "200px" });
    io.observe(frame);
  });
})();