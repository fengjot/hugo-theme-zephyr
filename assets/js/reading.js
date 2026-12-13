// Reading page enhancements — progress bar, back-to-top, TOC scroll-spy, focus mode, code-block copy.
// All optional: bails early when no hook is present, and each feature is guarded individually, so non-post pages skip cleanly.
(function () {
  var bar = document.querySelector("[data-progress]");
  var top = document.querySelector("[data-totop]");
  var focusBtn = document.querySelector("[data-focus]");
  var tocLinks = [].slice.call(document.querySelectorAll(".toc a"));
  var heads = tocLinks.map(function (a) {
    var h = a.getAttribute("href") || "";
    return h.charAt(0) === "#" ? document.getElementById(decodeURIComponent(h.slice(1))) : null;
  });
  var copyBtns = [].slice.call(document.querySelectorAll("[data-copy]"));
  if (!bar && !top && !focusBtn && !tocLinks.length && !copyBtns.length) return;

  // Copy a code block's text; flip the button to a "copied" state briefly.
  copyBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var block = btn.closest(".codeblock"), code = block && block.querySelector("code");
      if (!code || !navigator.clipboard) return;
      navigator.clipboard.writeText(code.innerText).then(function () {
        btn.classList.add("is-copied");
        setTimeout(function () { btn.classList.remove("is-copied"); }, 1600);
      });
    });
  });

  var ticking = false;
  function update() {
    var d = document.documentElement, max = d.scrollHeight - d.clientHeight, y = d.scrollTop;
    if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    if (top) top.classList.toggle("show", y > 400);
    if (heads.length) {
      var cur = 0;
      heads.forEach(function (h, i) { if (h && h.offsetTop - 120 <= y) cur = i; });
      tocLinks.forEach(function (a, i) { a.classList.toggle("active", i === cur); });
    }
    ticking = false;
  }
  // Scroll work only matters when at least one scroll-driven feature is present; a page
  // that merely has code blocks would otherwise run an empty update on every frame.
  if (bar || top || heads.length) {
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  if (top) top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  if (focusBtn) focusBtn.addEventListener("click", function () {
    var on = document.body.getAttribute("data-reading") !== "focus";
    document.body.setAttribute("data-reading", on ? "focus" : "default");
    focusBtn.setAttribute("aria-pressed", on);
  });
})();
