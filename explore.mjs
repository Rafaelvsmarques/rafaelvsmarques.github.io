// Native links work without scripts. Filters and theme sharing enhance only the active view.
const pt = document.documentElement.lang === 'pt-BR';
const theme = document.getElementById('explore-theme');
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
  theme.textContent = dark ? '☀' : '☾';
  try { localStorage.setItem('rm-theme', dark ? 'dark' : 'light'); } catch {}
}
if (theme) {
  theme.hidden = false;
  setTheme(document.documentElement.dataset.theme === 'dark');
  theme.addEventListener('click', () => setTheme(document.documentElement.dataset.theme !== 'dark'));
}
const controls = document.querySelector('.explore-controls');
if (controls) {
  const cards = [...document.querySelectorAll('[data-search]')];
  const search = document.getElementById('explore-search');
  const category = document.getElementById('explore-category');
  const count = document.getElementById('explore-count');
  const empty = document.getElementById('explore-empty');
  const normalize = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  function update() {
    const query = normalize(search.value.trim());
    let visible = 0;
    for (const card of cards) {
      const show = (category.value === 'all' || card.dataset.category === category.value) &&
                   normalize(card.dataset.search).includes(query);
      card.hidden = !show;
      if (show) visible++;
    }
    count.textContent = visible + (pt ? ' resultados' : ' results');
    empty.hidden = visible !== 0;
  }
  controls.hidden = false;
  search.addEventListener('input', update);
  category.addEventListener('change', update);
  document.getElementById('explore-reset').addEventListener('click', () => {
    search.value = ''; category.value = 'all'; update(); search.focus();
  });
}
