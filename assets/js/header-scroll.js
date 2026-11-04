// Header scroll behavior — frost once off the top, and auto-hide on scroll-down /
// reveal on scroll-up (a common sticky-nav pattern). Stays visible near the top.
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var lastY = window.scrollY;
  var ticking = false;
  function update() {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    // Hide only when scrolling down and already past the header; reveal on any upward scroll.
    if (y > header.offsetHeight && y > lastY + 4) {
      header.classList.add('is-hidden');
    } else if (y < lastY - 4 || y <= header.offsetHeight) {
      header.classList.remove('is-hidden');
    }
    lastY = y;
    ticking = false;
  }
  update();
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
})();
