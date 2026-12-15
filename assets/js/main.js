/* Progressive enhancement: all navigation remains visible without JavaScript. */
(() => {
  // Preserve links to individual sections and query strings when switching.
  const syncSection = () => document.querySelectorAll('.language-switch a').forEach(link => {
    link.search = window.location.search;
    link.hash = window.location.hash;
  });
  syncSection();
  window.addEventListener('hashchange', syncSection);
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;
  document.documentElement.classList.add('js');
  toggle.hidden = false;
  const close = () => { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); }
  });
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) close(); });
  const viewport = window.matchMedia('(min-width: 761px)');
  viewport.addEventListener('change', close);
})();

