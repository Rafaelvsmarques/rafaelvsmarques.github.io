// Dedicated pages remain fully navigable without JavaScript; only theme is enhanced.
const root = document.documentElement;
const theme = document.getElementById('practice-theme');
if (theme) {
  const render = () => {
    const dark = root.dataset.theme === 'dark';
    theme.setAttribute('aria-pressed', String(dark));
    theme.querySelector('span').textContent = dark ? '☀' : '☾';
  };
  theme.hidden = false;
  render();
  theme.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('rm-theme', next); } catch { /* private mode */ }
    render();
  });
}
// Measured clearance prevents keyboard or anchor focus from hiding under the sticky header.
const header = document.querySelector('.site-header');
if (header) {
  const measure = () => {
    root.style.scrollPaddingTop = Math.ceil(header.getBoundingClientRect().height + 14) + 'px';
  };
  measure();
  if (typeof ResizeObserver === 'function') new ResizeObserver(measure).observe(header);
  else window.addEventListener('resize', measure, {passive:true});
}
