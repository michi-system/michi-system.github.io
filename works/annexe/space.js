const space = document.querySelector('.space');
const show = () => {
  space.src = 'demo.html?lang=' + (Site.lang === 'zh-Hans' ? 'zh' : Site.lang);
};
document.addEventListener('site:lang', show);
show();
