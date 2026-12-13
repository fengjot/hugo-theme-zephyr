// Site search — fetches the per-language JSON index once and filters it live as you type.
// Matching: multi-keyword AND, each keyword a contiguous case-insensitive substring; titles
// (and tags) outrank body hits. Progressive: inert markup until this runs; a failed fetch
// degrades to a friendly message rather than breaking the page.
(function () {
  var root = document.querySelector("[data-search]");
  var openers = [].slice.call(document.querySelectorAll("[data-search-open]"));
  if (!root || !openers.length) return;

  var input = root.querySelector("[data-search-input]");
  var results = root.querySelector("[data-search-results]");
  var indexURL = root.getAttribute("data-search-index");
  var MSG = {
    loading: root.getAttribute("data-msg-loading") || "",
    hint: root.getAttribute("data-msg-hint") || "",
    none: root.getAttribute("data-msg-none") || "",
    error: root.getAttribute("data-msg-error") || ""
  };

  var docs = null;      // null = not loaded yet; [] = loaded (or failed)
  var failed = false;
  var loading = false;  // a fetch is in flight; reopening must not start a second one
  var previouslyFocused = null;   // element that opened the dialog; restored on close

  function esc(s) {
    return (s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function keys() {
    return input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  }
  function status(text) {
    results.innerHTML = '<p class="search__status">' + esc(text) + "</p>";
  }
  // Wrap every keyword occurrence in <mark>. Single-pass scan on the RAW text: one
  // alternation regex, each between/match segment escaped independently, then spliced
  // with literal <mark> tags. Prevents the sequential-replace bugs where later passes
  // would re-match earlier-inserted markup or hit inside HTML entities like &amp;.
  function mark(text, ks) {
    var valid = ks.filter(Boolean);
    if (!valid.length) return esc(text);
    var re = new RegExp("(" + valid.map(escRe).join("|") + ")", "gi");
    var out = "", last = 0, m;
    while ((m = re.exec(text)) !== null) {
      out += esc(text.slice(last, m.index)) + "<mark>" + esc(m[0]) + "</mark>";
      last = m.index + m[0].length;
    }
    return out + esc(text.slice(last));
  }
  // A ~110-char window around the earliest keyword hit, ellipsised at the cut edges.
  function snippet(text, ks) {
    if (!text) return "";
    var lower = text.toLowerCase(), pos = -1;
    ks.forEach(function (k) {
      var p = lower.indexOf(k);
      if (p !== -1 && (pos === -1 || p < pos)) pos = p;
    });
    var start = pos === -1 ? 0 : Math.max(0, pos - 30);
    var slice = text.slice(start, start + 110);
    return (start > 0 ? "…" : "") + mark(slice, ks) + (start + 110 < text.length ? "…" : "");
  }

  function run() {
    if (docs === null) return;                 // still loading; load() re-runs when ready
    if (failed) { status(MSG.error); return; }
    var ks = keys();
    if (!ks.length) { status(MSG.hint); return; }

    var hits = [];
    docs.forEach(function (d) {
      var title = (d.title || "").toLowerCase();
      var body = (d.text || "").toLowerCase();
      var tags = (d.tags || []).join(" ").toLowerCase();
      var score = 0, all = true;
      ks.forEach(function (k) {
        var inTitle = title.indexOf(k) !== -1;
        var inTag = tags.indexOf(k) !== -1;
        var inBody = body.indexOf(k) !== -1;
        if (!inTitle && !inTag && !inBody) { all = false; return; }
        if (inTitle) score += 12;              // title-first ranking
        if (inTag) score += 4;
        if (inBody) score += 1;
      });
      if (all) hits.push({ d: d, score: score });
    });

    hits.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;   // score first
      if (a.d.date === b.d.date) return 0;                 // then newest, ties kept stable
      return a.d.date < b.d.date ? 1 : -1;
    });

    if (!hits.length) { status(MSG.none); return; }
    var html = '<ul class="search__list">';
    hits.slice(0, 30).forEach(function (h) {
      var d = h.d;
      var meta = esc(d.date || "");
      if (d.tags && d.tags.length) meta += (meta ? " · " : "") + esc(d.tags.slice(0, 3).join(" / "));
      html += '<li><a class="search__item" href="' + esc(d.url) + '">'
        + '<span class="search__item-title">' + mark(d.title, ks) + "</span>"
        + '<span class="search__item-snippet">' + snippet(d.text, ks) + "</span>"
        + (meta ? '<span class="search__item-meta">' + meta + "</span>" : "")
        + "</a></li>";
    });
    results.innerHTML = html + "</ul>";
  }

  function load() {
    loading = true;
    status(MSG.loading);
    fetch(indexURL).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (data) {
      docs = data; failed = false; loading = false; run();
    }).catch(function () {
      docs = []; failed = true; loading = false; status(MSG.error);
    });
  }

  function open() {
    previouslyFocused = document.activeElement;
    root.hidden = false;
    requestAnimationFrame(function () { root.classList.add("is-open"); });
    document.body.classList.add("is-search-open");
    input.focus();
    if (docs === null) { if (!loading) load(); } else run();
  }
  function close() {
    root.classList.remove("is-open");
    document.body.classList.remove("is-search-open");
    setTimeout(function () { if (!root.classList.contains("is-open")) root.hidden = true; }, 200);
    // Return focus to whatever opened the dialog so keyboard users keep their place
    // in the tab sequence instead of being dumped at document.top after Esc.
    if (previouslyFocused && typeof previouslyFocused.focus === "function") {
      previouslyFocused.focus();
    }
    previouslyFocused = null;
  }

  // Focus trap. aria-modal=true on the panel already tells assistive tech to keep
  // navigation inside, but browsers vary in how strictly they enforce Tab order
  // against that hint, so we cycle manually: Tab on last wraps to first,
  // Shift+Tab on first wraps to last. Re-query on every keydown so dynamically
  // injected search__item links from `run()` are included in the cycle.
  root.addEventListener("keydown", function (e) {
    if (e.key !== "Tab" || root.hidden) return;
    var focusables = root.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  });

  openers.forEach(function (b) { b.addEventListener("click", open); });
  [].slice.call(root.querySelectorAll("[data-search-close]")).forEach(function (el) {
    el.addEventListener("click", close);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !root.hidden) close();
  });
  var timer;
  input.addEventListener("input", function () {
    clearTimeout(timer); timer = setTimeout(run, 120);
  });
})();
