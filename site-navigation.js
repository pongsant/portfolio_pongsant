(() => {
  const back = document.querySelector('[data-site-back]');
  if (!back || back.dataset.siteBack === 'parent') return;
  let hasInternalPreviousPage = false;
  try {
    const previous = new URL(document.referrer);
    hasInternalPreviousPage = previous.origin === location.origin && previous.href !== location.href;
  } catch (_) {
    // Direct visits use the parent link supplied in the HTML.
  }
  back.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (hasInternalPreviousPage && history.length > 1) {
      event.preventDefault();
      history.back();
    }
  });
})();
