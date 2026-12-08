(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('main-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }
  var filters = document.querySelectorAll('.filters button');
  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      var cat = b.getAttribute('data-filter');
      filters.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      document.querySelectorAll('.tile').forEach(function (t) {
        t.classList.toggle('is-hidden', !(cat === 'all' || t.getAttribute('data-cat') === cat));
      });
    });
  });
  document.querySelectorAll('.tile img').forEach(function (img) {
    img.addEventListener('click', function () {
      var lb = document.createElement('div'); lb.className = 'lb';
      var big = document.createElement('img'); big.src = img.src; big.alt = img.alt;
      lb.appendChild(big); lb.addEventListener('click', function () { lb.remove(); });
      document.body.appendChild(lb);
    });
  });
  var form = document.getElementById('enquiry');
  if (form) {
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var lines = ['Name: ' + (d.get('name') || ''), 'Organisation: ' + (d.get('organisation') || ''),
        'Email: ' + (d.get('email') || ''), 'Phone: ' + (d.get('phone') || ''),
        'Enquiry type: ' + (d.get('enquiry_type') || ''), '', (d.get('message') || '')];
      var subject = 'Website enquiry: ' + (d.get('enquiry_type') || 'General');
      window.location.href = 'mailto:tmgqserv@yahoo.com?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      status.hidden = false;
      status.textContent = 'Your email application should open with your enquiry ready to send. If it does not, email tmgqserv@yahoo.com directly.';
    });
  }
})();
