(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;

  // scroll reveal
  var rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    root.classList.add('js-ready');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    rev.forEach(function (el) { io.observe(el); });
  } else {
    rev.forEach(function (el) { el.classList.add('in'); });
  }

  // flip cards: keyboard and touch
  document.querySelectorAll('.flip').forEach(function (f) {
    f.tabIndex = 0;
    f.setAttribute('role', 'button');
    f.setAttribute('aria-label', (f.querySelector('h3') || {}).textContent + ' (press Enter to flip)');
    f.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('is-flipped'); }
    });
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
      f.addEventListener('click', function () { f.classList.toggle('is-flipped'); });
    }
  });

  // 3D tilt on plain cards (mouse only)
  if (canHover && !reduce) {
    document.querySelectorAll('.card.plain').forEach(function (el) {
      el.classList.add('tilt');
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(900px) rotateX(' + (-y * 6).toFixed(2) + 'deg) rotateY(' + (x * 6).toFixed(2) + 'deg) translateY(-4px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  // count-up for the statistics band
  if (!reduce && 'IntersectionObserver' in window) {
    document.querySelectorAll('.band strong').forEach(function (el) {
      var m = el.textContent.match(/^(\d[\d,]*)(.*)$/);
      if (!m) return;
      var target = parseInt(m[1].replace(/,/g, ''), 10);
      var comma = m[1].indexOf(',') > -1;
      var suffix = m[2];
      function fmt(v) { return (comma ? v.toLocaleString('en-US') : String(v)) + suffix; }
      el.textContent = fmt(0);
      var t0 = null;
      function step(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min((ts - t0) / 1400, 1);
        el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      }
      var o = new IntersectionObserver(function (entries, ob) {
        if (entries[0].isIntersecting) { requestAnimationFrame(step); ob.disconnect(); }
      }, { threshold: 0.5 });
      o.observe(el);
    });
  }
})();
