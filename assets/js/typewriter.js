// Typewriter — types the hero subtitle phrases from data-phrases, cycling through them.
// Respects reduced-motion (leaves the static first phrase untouched).
(function () {
  var el = document.querySelector('[data-typewriter]');
  if (!el) return;
  var phrases;
  try { phrases = JSON.parse(el.getAttribute('data-phrases')); } catch (e) { return; }
  if (!phrases || !phrases.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var speed = parseInt(el.getAttribute('data-speed'), 10) || 90;
  var pause = parseInt(el.getAttribute('data-pause'), 10) || 1800;
  var pi = 0, ci = 0, deleting = false;
  el.textContent = '';

  function tick() {
    var p = phrases[pi];
    ci += deleting ? -1 : 1;
    el.textContent = p.slice(0, ci);
    var delay = deleting ? speed / 2 : speed;
    if (!deleting && ci === p.length) {
      if (phrases.length === 1) return;            // single phrase: type once and stop
      deleting = true; delay = pause;
    } else if (deleting && ci === 0) {
      deleting = false; pi = (pi + 1) % phrases.length; delay = speed * 3;
    }
    setTimeout(tick, delay);
  }
  tick();
})();
