// Run in the head so an old bookmark or Back does not show the wrong language.
(() => {
  const key = 'aratrika:language:' + document.currentScript.dataset.root;
  const current = document.documentElement.lang;
  const paths = {};
  for (const code of ['en', 'fr']) {
    const link = document.querySelector('link[rel="alternate"][hreflang="' + code + '"]');
    if (link) paths[code] = new URL(link.href).pathname;
  }

  function applyChoice() {
    let choice;
    try { choice = sessionStorage.getItem(key); }
    catch { return; } // Storage disabled: the ordinary bilingual links still work.
    if ((choice !== 'en' && choice !== 'fr') || choice === current || !paths[choice]) return;
    // Use only the path so a preview never redirects to the production domain.
    const next = new URL(location.href);
    next.pathname = paths[choice];
    if (next.href !== location.href) location.replace(next.href);
  }

  // Only an explicit choice overrides a first visit to a shared /fr/ or / URL.
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.altKey || event.shiftKey) return;
    const link = event.target.closest('.language-switch a[hreflang]');
    if (!link) return;
    try { sessionStorage.setItem(key, link.hreflang); }
    catch { /* Follow the normal link even if browser storage is unavailable. */ }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) applyChoice();
  });
  applyChoice();
})();
