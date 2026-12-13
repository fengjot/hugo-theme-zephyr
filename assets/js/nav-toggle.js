// Mobile nav — progressive enhancement. Adds .js-nav to <html> so the CSS switches the
// narrow-screen header from a horizontal-scroll nav strip (no-JS fallback) to a single-row
// hamburger dropdown. Toggles open state, keeps aria-expanded in sync, and closes on link
// activation, Escape, or a click outside the nav.
(function () {
  document.documentElement.classList.add('js-nav');
  var root = document.documentElement;
  var nav = document.querySelector('.site-header nav');
  var btn = document.querySelector('.nav-toggle');
  if (!nav || !btn) return;
  var list = nav.querySelector('ul');

  function close() {
    nav.classList.remove('is-open');
    root.classList.remove('nav-open');
    btn.setAttribute('aria-expanded', 'false');
  }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = nav.classList.toggle('is-open');
    root.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  if (list) list.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !nav.classList.contains('is-open')) return;
    close();
    // Focus may be on a link inside the collapsed list, which is about to be hidden.
    btn.focus();
  });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) close(); });
})();
