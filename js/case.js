(function () {
  // Пауза / Играть для анимированных материалов (внутри <figure data-motion> с <video>)
  document.querySelectorAll('[data-motion]').forEach(function (fig) {
    var btn = fig.querySelector('[data-toggle]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var v = fig.querySelector('video');
      if (!v) return;
      if (v.paused) { v.play(); btn.textContent = 'Пауза'; }
      else { v.pause(); btn.textContent = 'Играть'; }
    });
  });

  // Якорные ссылки (#works, #about, #contact, #top) скроллят плавно к нужному блоку,
  // а заглушки href="#" ничего не делают (раньше они бросали страницу в начало).
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var h = a.getAttribute('href');
    e.preventDefault();
    if (h === '#') return;
    if (h === '#top') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    var t = document.getElementById(h.slice(1));
    if (!t) return;
    t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    try { history.replaceState(null, '', h); } catch (_) {}
  });

  // Раскрывающиеся блоки (About: Expertise / Tools)
  document.querySelectorAll('.acc__head').forEach(function (b) {
    b.addEventListener('click', function () {
      var li = b.closest('.acc');
      var open = !li.classList.contains('is-open');
      li.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();
