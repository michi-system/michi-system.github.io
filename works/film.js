// アプリの録画。サイトの明暗と画面の幅に合うものを読み、動きを減らす設定なら静止画のままにする。
const film = document.querySelector('.film');
const still = matchMedia('(prefers-reduced-motion: reduce)'),
  narrow = matchMedia('(max-width: 600px)');
function load() {
  const name =
    film.dataset.film +
    (Site.dark ? '-dark' : '-light') +
    (film.classList.contains('tall') && narrow.matches ? '-phone' : '');
  film.poster = `${name}.jpg`;
  if (still.matches) {
    film.removeAttribute('src');
    film.load();
    return;
  }
  film.src = `${name}.mp4`;
  film.play().catch(() => {});
}
document.addEventListener('site:theme', load);
for (const m of [still, narrow]) m.addEventListener('change', load);
load();
