/* VECTRA: если файла картинки нет (или он не загрузился) — слот остаётся на месте
   с нужной пропорцией и подписью «имя файла · пропорция». */
(function () {
  function mark(img) {
    var s = img.closest('.slot');
    if (s) s.classList.add('is-empty');
  }
  document.querySelectorAll('.slot img').forEach(function (img) {
    img.addEventListener('error', function () { mark(img); });
    if (img.complete && img.naturalWidth === 0) mark(img);
  });
})();
