// Contact popovers — progressive enhancement over the native <details>.
// Without JS the card still opens on click; this only adds: single-open accordion,
// click-outside and Esc to close, and click-to-copy feedback (mirrors reading.js).
(function () {
  var pops = [].slice.call(document.querySelectorAll(".social-pop"));
  // Any element with data-copy gets the clipboard + is-copied flash. Selector kept
  // broad so the About page's contact cards reuse this handler alongside the header popovers.
  var copyBtns = [].slice.call(document.querySelectorAll("[data-copy]"));
  if (!pops.length && !copyBtns.length) return;

  // Keep at most one card open at a time.
  pops.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) pops.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  // A click anywhere outside a popover closes them all.
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".social-pop")) pops.forEach(function (d) { d.open = false; });
  });

  // Esc closes the open card and returns focus to its trigger.
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    pops.forEach(function (d) {
      if (d.open) { d.open = false; var s = d.querySelector("summary"); if (s) s.focus(); }
    });
  });

  // Copy the contact value; flash a "copied" state on the button and swap the hint briefly.
  copyBtns.forEach(function (btn) {
    // Cache the hint's original text once: re-reading it per click would capture the
    // "copied" text when a second click lands inside the flash window.
    var hint = btn.parentElement.querySelector(".pop-card__hint");
    var orig = hint ? hint.textContent : "";
    var timer = null;
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-copy");
      // Skip bare `data-copy` buttons (the code-block copy in reading.js carries its text in the
      // DOM, not the attribute) — otherwise we'd write an empty string and clobber that copy.
      if (!val || !navigator.clipboard) return;
      var done = btn.getAttribute("data-copied") || "";
      navigator.clipboard.writeText(val).then(function () {
        btn.classList.add("is-copied");
        if (hint && done) hint.textContent = done;
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.classList.remove("is-copied");
          if (hint) hint.textContent = orig;
        }, 1600);
      });
    });
  });
})();
