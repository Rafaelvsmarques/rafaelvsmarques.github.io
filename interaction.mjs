// Small progressive interaction layer for both the React and static portfolio.
// Native navigation and filtering remain usable when this module is unavailable.
export function currentSection(sections, offset, atEnd, explicit = "") {
  // A section explicitly requested by the user is stable throughout smooth/focus scrolling.
  if (explicit && sections.some(section => section.id === explicit)) return explicit;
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
  let explicitSection = '';
  let pendingTab = '';
  function remember(id) {
    explicitSection = sections.some(section => section.id === id) ? id : '';
  }
  function rememberHash() {
    try { remember(decodeURIComponent(location.hash.slice(1))); }
    catch { remember(''); }
  }
  function release() {
    pendingTab = '';
    if (explicitSection) {
      explicitSection = '';
      schedule();
    }
  }
  function update() {
    scheduled = false;
    if (!header?.isConnected) return;
    const height = Math.ceil(header.getBoundingClientRect().height);
    const clearance = height + 14;
    root.style.setProperty('--nav-clearance', clearance + 'px');
    header.classList.toggle('is-scrolled', window.scrollY > 16);
    const atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 4;
    const entries = sections.map(section => ({id: section.id, top: section.getBoundingClientRect().top}));
    const current = currentSection(entries, clearance + 18, atEnd && window.scrollY > 0, explicitSection);
    for (const [link, id] of navLinks) {
      if (id === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    // Animate only a menu destination when its content reaches the viewport.
    // Native anchors, layout and scrollspy continue to work without animation.
    if (pendingTab) {
      const target = sections.find(section => section.id === pendingTab);
      if (!target || matchMedia('(prefers-reduced-motion: reduce)').matches) pendingTab = '';
      else {
        const rect = target.getBoundingClientRect();
        if (rect.top <= Math.min(clearance + 96, window.innerHeight * .8) && rect.bottom > clearance) {
          pendingTab = '';
          target.classList.add('rm-tab-arrival');
          target.addEventListener('animationend', () => target.classList.remove('rm-tab-arrival'), {once:true});
        }
      }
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
      // Direct visits and PT/EN links already contain the intentional destination.
      rememberHash();
      resize?.observe(header);
      if (active.querySelector('main')) resize?.observe(active.querySelector('main'));
      // Apply the measured clearance before any first-frame anchor scrolling.
      update();
    }
    // Static markup already exposes the route. Reapply its real link when
    // React replaces the fallback, just as we rebind navigation and ARIA.
    // This keeps the existing compiled app and its project data untouched.
    const en = document.documentElement.lang === 'en';
    const forensicFile = en ? 'forensics.html' : 'forense.html';
    if (nav && !nav.querySelector('[data-route="forensics"]')) {
      const link = document.createElement('a');
      link.href = forensicFile;
      link.dataset.route = 'forensics';
      link.textContent = en ? 'Forensics' : 'Forense';
      nav.insertBefore(link, nav.querySelector('a[href="#projetos"]'));
    }
    const about = active.querySelector('#sobre .about-aside');
    if (about && !about.querySelector('.forensic-cta')) {
      const link = document.createElement('a');
      link.href = forensicFile;
      link.className = 'forensic-cta';
      link.textContent = en ? 'Explore my digital forensics practice →' : 'Conheça minha atuação em computação forense →';
      about.append(link);
    }
    // The static generator is the source of the bilingual FAROL information.
    // Reuse its template in the React layout; leave metrics and state intact.
    const farol = active.querySelector('.farol-intro')?.closest('article');
    const farolInfo = document.getElementById('farol-info-template');
    if (farol && farolInfo && !farol.querySelector('.farol-info')) {
      farol.querySelector('.farol-intro').after(farolInfo.content.cloneNode(true));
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
  window.addEventListener('hashchange', () => {
    rememberHash();
    update();
  });
  // Mark explicit navigation synchronously, before the hashchange and smooth scroll.
  // Scrollspy resumes on real scrolling input, not a link's focus/auto-scroll.
  document.addEventListener('click', event => {
    const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    if (!anchor || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    try { remember(decodeURIComponent(anchor.hash.slice(1))); }
    catch { remember(''); }
    pendingTab = anchor.closest('header nav') ? explicitSection : '';
    update();
  }, true);
  // Keyboard focus may move the viewport without a wheel or scroll key. Follow
  // the section reached by that focus, but do not let focus on the sticky
  // language control invalidate the explicitly requested anchor.
  document.addEventListener('focusin', event => {
    const target = event.target;
    if (!(target instanceof Element) || !target.matches(':focus-visible') ||
        !target.closest('main')) return;
    const section = sections.find(item => item.contains(target));
    remember(section?.id || '');
    schedule();
  });
  window.addEventListener('wheel', release, {passive:true});
  window.addEventListener('touchmove', release, {passive:true});
  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target instanceof Element && event.target.closest('input,textarea,select,button,[contenteditable="true"],[role="slider"]')) return;
    if (['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(event.key)) release();
  });
  // A click in the native scrollbar gutter is also a manual scrolling intention.
  window.addEventListener('pointerdown', event => {
    if (event.clientX >= root.clientWidth && root.clientWidth < innerWidth) release();
  }, {passive:true});
  // React deliberately replaces the static shell after loading. Rebind to the new shell
  // and refresh filter controls when React replaces nodes, without polling or re-rendering.
  new MutationObserver(refresh).observe(document.body, {childList:true, subtree:true, attributes:true, attributeFilter:['hidden']});
  refresh();
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup, {once:true});
  else setup();
}
