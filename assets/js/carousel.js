// Carousel — autoplay (params.carousel.autoplay ms), pause on hover. Wheel steps slides
// only on clearly horizontal intent (trackpad deltaX dominant, or Shift+Wheel which
// browsers route to deltaX); vertical wheel is left alone so users can still scroll the
// page normally when their cursor happens to be over the carousel.
(function () {
  var root = document.querySelector('[data-carousel]');
  if (!root) return;
  var track = root.querySelector('.carousel__track');
  var slides = Array.prototype.slice.call(track.children);
  if (slides.length < 2) return;

  var index = 0, timer = null, hovering = false;
  var interval = parseInt(root.getAttribute('data-interval'), 10) || 0;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Build dots below the carousel
  var slideLabel = root.getAttribute('data-slide-label') || 'Slide {n}';
  var dots = document.createElement('div');
  dots.className = 'carousel__dots';
  slides.forEach(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'carousel__dot';
    b.setAttribute('aria-label', slideLabel.replace('{n}', i + 1));
    b.addEventListener('click', function () { go(i); reset(); });
    dots.appendChild(b);
  });
  root.parentNode.appendChild(dots);

  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(' + (-index * 100) + '%)';
    Array.prototype.forEach.call(dots.children, function (d, j) {
      d.setAttribute('aria-current', j === index ? 'true' : 'false');
    });
  }
  function next() { go(index + 1); }
  function prev() { go(index - 1); }
  function play() { if (interval > 0 && !reduce && !hovering) timer = setInterval(next, interval); }
  function stop() { clearInterval(timer); timer = null; }
  function reset() { stop(); play(); }

  // Pause autoplay while pointing at the carousel or its dots. The dots sit outside the
  // carousel element, so listening on the root alone resumed autoplay the moment the
  // pointer moved onto them — including right after a dot click.
  [root, dots].forEach(function (el) {
    el.addEventListener('mouseenter', function () { hovering = true; stop(); });
    el.addEventListener('mouseleave', function () { hovering = false; play(); });
  });

  // Horizontal-only wheel hijack — see header for the intent rule; the earlier unconditional
  // preventDefault trapped page scroll whenever the cursor crossed the carousel.
  var cooling = false;
  root.addEventListener('wheel', function (e) {
    var horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (!horizontal) return;                 // vertical intent: let the page scroll
    e.preventDefault();
    if (cooling) return;
    if (e.deltaX > 0) next(); else prev();
    cooling = true;
    setTimeout(function () { cooling = false; }, 500);
  }, { passive: false });

  go(0);
  play();
})();
