// Top bar: marks the current page, frosts on scroll, and opens the phone menu sheet.
(function () {
  var bar = document.getElementById('topbar');
  if (!bar) return;
  var here = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  bar.querySelectorAll('[data-nav]').forEach(function (a) {
    var p = a.getAttribute('href');
    if (p === here || (p === '/' && here === '/index')) a.setAttribute('aria-current', 'page');
  });
  var onScroll = function () { bar.classList.toggle('scrolled', scrollY > 24); };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  var btn = bar.querySelector('.tb-menu'), sheet = document.getElementById('tbSheet');
  if (!btn || !sheet) return;
  var set = function (open) { btn.setAttribute('aria-expanded', open); sheet.hidden = !open; };
  btn.addEventListener('click', function () { set(sheet.hidden); });
  sheet.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
