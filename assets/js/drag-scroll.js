// Drag-to-scroll for horizontal strips ([data-dragscroll]). Enhancement only:
// native wheel/touch scrolling still works if JS is off. Pointer capture is deferred
// until a real drag begins, so a plain click still reaches the inner link; once a drag
// is under way the click is suppressed so scrolling does not navigate.
(function () {
  var strips = document.querySelectorAll("[data-dragscroll]");
  if (!strips.length) return;
  strips.forEach(function (el) {
    var down = false, startX = 0, startLeft = 0, moved = false;
    // Mark as draggable only when content overflows, so the grab cursor is honest.
    var sync = function () { el.classList.toggle("is-draggable", el.scrollWidth > el.clientWidth + 1); };
    sync();
    window.addEventListener("resize", sync, { passive: true });
    // Self-hosted fonts swap in after load and can change the strip's scrollWidth.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);

    el.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      down = true; moved = false;
      startX = e.clientX; startLeft = el.scrollLeft;
    });
    el.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) {
        moved = true;
        el.setPointerCapture(e.pointerId);
        el.classList.add("is-dragging");
      }
      if (moved) el.scrollLeft = startLeft - dx;
    });
    var end = function (e) {
      if (!down) return;
      down = false;
      if (moved) { try { el.releasePointerCapture(e.pointerId); } catch (err) {} }
      el.classList.remove("is-dragging");
      // A cancelled drag is followed by no click, so the click handler below never gets to
      // clear the flag — and the next real click would be swallowed.
      if (e.type === "pointercancel") moved = false;
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("click", function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
  });
})();
