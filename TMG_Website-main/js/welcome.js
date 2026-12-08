(function () {
  var v = document.getElementById('welcome-video');
  if (!v) return;
  var items = [].slice.call(document.querySelectorAll('.cue'));
  function mark(t) {
    items.forEach(function (b) {
      var on = t >= parseFloat(b.dataset.start) && t < parseFloat(b.dataset.end);
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }
  v.addEventListener('timeupdate', function () { mark(v.currentTime); });
  v.addEventListener('ended', function () { mark(-1); });
  items.forEach(function (b) {
    b.addEventListener('click', function () {
      v.currentTime = parseFloat(b.dataset.start);
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    });
  });
})();
