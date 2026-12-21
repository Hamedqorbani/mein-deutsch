(function () {
  'use strict';
  const input = document.getElementById('globalWordSearch');
  const list = document.getElementById('globalSearchSuggestions');
  if (!input || !list) return;

  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-haspopup', 'listbox');
  input.setAttribute('aria-controls', 'globalSearchSuggestions');
  input.setAttribute('aria-expanded', 'false');
  let activeIndex = -1;

  function options() {
    return Array.from(list.querySelectorAll('button[data-global-index]'));
  }
  function sync() {
    const items = options();
    items.forEach((item, index) => {
      if (!item.id) item.id = 'global-search-option-' + index;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(index === activeIndex));
    });
    const expanded = !list.classList.contains('hidden') && items.length > 0;
    input.setAttribute('aria-expanded', String(expanded));
    if (expanded && activeIndex >= 0 && items[activeIndex]) {
      input.setAttribute('aria-activedescendant', items[activeIndex].id);
    } else {
      input.removeAttribute('aria-activedescendant');
    }
    if (!expanded) activeIndex = -1;
  }

  input.addEventListener('input', () => {
    activeIndex = -1;
    window.setTimeout(sync, 0);
  });

  // Capture before the existing Enter handler so an active suggestion is
  // selected instead of submitting a second, typed full-text search.
  input.addEventListener('keydown', event => {
    const items = options();
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!items.length || list.classList.contains('hidden')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      activeIndex = activeIndex < 0
        ? (direction > 0 ? 0 : items.length - 1)
        : (activeIndex + direction + items.length) % items.length;
      sync();
    } else if (event.key === 'Enter' && activeIndex >= 0 && items[activeIndex]) {
      event.preventDefault();
      event.stopImmediatePropagation();
      items[activeIndex].click();
      activeIndex = -1;
      window.setTimeout(sync, 0);
    } else if (event.key === 'Escape') {
      activeIndex = -1;
      window.setTimeout(sync, 0);
    }
  }, true);

  list.addEventListener('click', event => {
    if (event.target.closest('button[data-global-index]')) {
      activeIndex = -1;
      window.setTimeout(sync, 0);
    }
  });

  new MutationObserver(() => {
    if (list.classList.contains('hidden')) activeIndex = -1;
    sync();
  }).observe(list, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  sync();
})();