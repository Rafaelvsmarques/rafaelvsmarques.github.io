// Small progressive interaction layer for both the React and static portfolio.
// Native navigation and filtering remain usable when this module is unavailable.
export function currentSection(sections, offset, atEnd) {
  if (atEnd) return sections.at(-1)?.id || '';
  return sections.filter(section => section.top <= offset).at(-1)?.id || '';
}

export function localeHref(path, id) {
  return path.split('#')[0] + (id ? '#' + encodeURIComponent(id) : '');
}

function setup() {
  const root = document.documentElement;
  let header, nav, language, localePath, navLinks = [], sections = [];
  let scheduled = false;
  function update() {
    scheduled = false;
    if (!header?.isConnected) return;
    const height = Math.ceil(header.getBoundingClientRect().height);
    const clearance = height + 14;
    root.style.setProperty('--nav-clearance', clearance + 'px');
    header.classList.toggle('is-scrolled', window.scrollY > 16);
    const atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 4;
    const entries = sections.map(section => ({id: section.id, top: section.getBoundingClientRect().top}));
    const current = currentSection(entries, clearance + 18, atEnd && window.scrollY > 0);
    for (const [link, id] of navLinks) {
      if (id === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    // Switching languages keeps the visible section; the existing PT/EN URLs stay canonical.
    if (language && localePath) language.setAttribute('href', localeHref(localePath, current));
  }
  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  }
  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
  function refresh() {
    const active = document.querySelector('#react-root:not([hidden])') || document.getElementById('legacy-shell');
    const next = active?.querySelector('header');
    if (!next) return;
    if (next !== header) {
      resize?.disconnect();
      header = next;
      nav = header.querySelector('nav');
      language = header.querySelector('.language');
      localePath = language?.getAttribute('href')?.split('#')[0];
      navLinks = Array.from(nav?.querySelectorAll('a[href^="#"]') || []).map(link => [link, link.hash.slice(1)]);
      // Document order matters: Skills precedes Projects in React, and the reverse in the menu.
      const ids = new Set(navLinks.map(entry => entry[1]));
      sections = Array.from(active.querySelectorAll('[id]')).filter(el => ids.has(el.id));
      resize?.observe(header);
      if (active.querySelector('main')) resize?.observe(active.querySelector('main'));
      // Apply the measured clearance before any first-frame anchor scrolling.
      update();
    }
    const grid = active.querySelector('.project-grid, .projects');
    if (grid) {
      grid.id ||= 'project-results';
      for (const el of active.querySelectorAll('#search, .filters button')) {
        if (el.getAttribute('aria-controls') !== grid.id) el.setAttribute('aria-controls', grid.id);
      }
    }
    schedule();
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule, {passive:true});
  window.addEventListener('hashchange', schedule);
  // React deliberately replaces the static shell after loading. Rebind to the new shell
  // and refresh filter controls when React replaces nodes, without polling or re-rendering.
  new MutationObserver(refresh).observe(document.body, {childList:true, subtree:true, attributes:true, attributeFilter:['hidden']});
  refresh();
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup, {once:true});
  else setup();
}
