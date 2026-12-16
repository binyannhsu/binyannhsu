// Mobile menu, footer year, and the publication search box.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var search = document.getElementById('pub-search');
  if (search) {
    var items = Array.prototype.slice.call(document.querySelectorAll('.pub'));
    var headings = Array.prototype.slice.call(document.querySelectorAll('.pub-year'));
    var count = document.getElementById('pub-count');
    var update = function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (li) {
        var hit = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
        li.hidden = !hit;
        if (hit) shown++;
      });
      headings.forEach(function (h) {
        var list = h.nextElementSibling;
        var any = list && list.querySelector('.pub:not([hidden])');
        h.hidden = !any;
        if (list) list.hidden = !any;
      });
      if (count) count.textContent = shown + ' of ' + items.length + ' papers';
    };
    search.addEventListener('input', update);
    update();
  }
})();

// Photos are CSS backgrounds; hide the "[ photo ]" placeholder once the file loads.
(function () {
  document.querySelectorAll('.photo').forEach(function (el) {
    var m = /url\(['"]?([^'")]+)['"]?\)/.exec(el.getAttribute('style') || '');
    if (!m) return;
    var img = new Image();
    img.onload = function () { el.classList.add('loaded'); };
    img.src = m[1];
  });
})();
