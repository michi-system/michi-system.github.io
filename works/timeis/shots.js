// 言語に合わせて画面の画像を替える。明暗は HTML の source の media で端末に合わせる。
// 制限中の画面は実機でしか撮れず日本語だけなので、data-lang で固定する
const swap = () =>
  document.querySelectorAll('[data-shot]').forEach(img => {
    const file = mode => `shots/${img.dataset.lang ?? Site.lang}-${mode}-${img.dataset.shot}.jpg`;
    img.previousElementSibling.srcset = file('dark');
    img.src = file('light');
    img.alt = img.closest('figure').querySelector('b').textContent;
  });
document.addEventListener('site:lang', swap);
swap();
