(() => {
  'use strict';

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
  const root = document.documentElement;
  const lang = root.lang;
  const home = lang === 'en' ? '/en/' : '/';
  const {repos, themes} = window.__ARCHIVE__;
  const fold = (s) => s.toLowerCase().replace(/ı/g, 'i').normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  const index = repos.map(repo => ({
    repo, name: fold(repo.name), slug: fold(repo.slug),
    use: fold(repo.verdict_use), skip: fold(repo.verdict_skip),
    all: fold([repo.name, repo.slug, repo.url.split('/')[3], repo.subtitle, repo.summary,
      ...repo.use_cases, repo.themeLabel, repo.theme, repo.language, repo.license,
      repo.verdict_use, repo.verdict_skip].join(' ')),
  }));

  function search(query, scope = 'all') {
    const q = fold(query.trim());
    const terms = q ? q.split(/\s+/) : [];
    const matches = text => terms.every(term => text.includes(term));
    const results = [];
    for (const entry of index) {
      if (!matches(entry[scope])) continue;
      const {repo, name, slug} = entry;
      let rank = 3;
      if (q === name || q === slug) rank = 0;
      else if (terms.includes(name) || terms.includes(slug)) rank = 1;
      else if (q && (name.startsWith(terms[0]) || slug.startsWith(terms[0]))) rank = 2;
      results.push({repo, rank, use: !!q && matches(entry.use), skip: !!q && matches(entry.skip)});
    }
    return results.sort((a, b) => a.rank - b.rank || b.repo.stars - a.repo.stars);
  }

  const facets = {
    theme: new Set(themes.filter(t => t.count).map(t => t.key)),
    language: new Set(repos.map(r => r.languageKey)),
  };
  if (repos.some(repo => repo.editorPick)) facets.theme.add('picks');
  const defaults = {q: '', scope: 'all', sort: 'stars-desc', view: 'list'};
  function readState() {
    const params = new URLSearchParams(location.search);
    const state = {...defaults, q: params.get('q') || ''};
    for (const [key, choices] of Object.entries(facets)) {
      const values = params.getAll(key).flatMap(value => value.split(','));
      state[key] = new Set(values.filter(value => choices.has(value)));
    }
    if (state.q.trim() && ['use', 'skip'].includes(params.get('scope'))) state.scope = params.get('scope');
    if (['stars-asc', 'name', 'katalog'].includes(params.get('sort'))) state.sort = params.get('sort');
    if (params.get('view') === 'grid') state.view = 'grid';
    return state;
  }

  let state = readState();
  function catalogParams() {
    const params = new URLSearchParams();
    for (const key of ['q', 'theme', 'language', 'scope', 'sort', 'view']) {
      if (state[key] instanceof Set) {
        for (const value of state[key]) params.append(key, value);
      } else if (state[key] !== defaults[key]) params.set(key, state[key]);
    }
    return params;
  }

  function updateLinks() {
    const query = catalogParams().toString();
    for (const link of $$('a[data-state]')) {
      const palette = new URL(link.href).searchParams.has('palette');
      link.search = query;
      if (palette) link.search += (query ? '&' : '') + 'palette=1';
      if (link.dataset.setLang && root.dataset.page === 'home') link.hash = location.hash;
    }
    return query ? '?' + query : '';
  }
  const repoHref = slug => home + 'repos/' + encodeURIComponent(slug) + '/';

  const menu = $('#menuToggle');
  const nav = $('#navActions');
  const mobile = matchMedia('(max-width: 719px)');
  function closeMenu(restore = true) {
    if (menu.getAttribute('aria-expanded') !== 'true') return;
    menu.setAttribute('aria-expanded', 'false');
    if (restore) menu.focus({preventScroll: true});
  }
  menu.addEventListener('click', () => {
    if (menu.getAttribute('aria-expanded') === 'true') closeMenu();
    else menu.setAttribute('aria-expanded', 'true');
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) {
      closeMenu(!event.target.closest('a,button,input,select,summary'));
    }
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && event.target !== menu) closeMenu(false);
  });
  mobile.addEventListener('change', () => {
    if (mobile.matches && nav.contains(document.activeElement)) menu.focus();
    if (!mobile.matches && document.activeElement === menu) $('.search-trigger').focus();
    closeMenu(false);
  });

  const themeToggle = $('[data-theme-toggle]');
  function syncTheme() {
    const dark = root.dataset.theme === 'dark';
    themeToggle.setAttribute('aria-pressed', String(dark));
    const night = ['home', 'notfound'].includes(root.dataset.page);
    $('meta[name="theme-color"]').content = night ? '#0B1026' : dark ? '#12141C' : '#F7F3EA';
  }
  themeToggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('go-theme', root.dataset.theme); } catch { /* Storage is optional. */ }
    syncTheme();
  });
  syncTheme();
  try { localStorage.setItem('go-lang', lang); } catch { /* Storage is optional. */ }

  function pressed(button, active) {
    button.setAttribute('aria-pressed', String(active));
    button.classList.toggle('is-active', active);
  }

  function initCatalog() {
    const sky = $('.sky');
    if (sky && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        sky.classList.toggle('in-view', entry.isIntersecting);
      });
      observer.observe(sky);
    }
    const grid = $('#repoGrid');
    const input = $('#catalogSearch');
    const sort = $('#sortSelect');
    const rows = new Map($$('.repo-card', grid).map(row => [row.dataset.slug, row]));
    const filterToggle = $('#filterToggle');
    const scope = $('#scope');
    const reset = $('#reset');
    const countLabel = $('#resultCount');
    const expanded = new Map();
    const controls = $$('#filters [data-theme], #filters [data-language], [data-view], [data-scope]');
    let matches = new Map();

    function displayVerdict(row) {
      const slug = row.dataset.slug;
      const match = matches.get(slug);
      const both = match.use && match.skip && state.scope === 'all';
      const open = expanded.get(slug) ?? both;
      const use = open || (!both && match.use && state.scope !== 'skip');
      const skip = open || (!both && match.skip && state.scope !== 'use');
      $('.verdict-toggle', row).setAttribute('aria-expanded', String(open));
      $('.reasons', row).hidden = !use && !skip;
      $('.use', row).hidden = !use;
      $('.skip', row).hidden = !skip;
    }

    function render(mode = 'replaceState') {
      const suffix = updateLinks();
      const url = new URL(location.href);
      for (const key of [...Object.keys(defaults), ...Object.keys(facets), 'palette']) url.searchParams.delete(key);
      for (const [key, value] of catalogParams()) url.searchParams.append(key, value);
      if (url.href !== location.href) history[mode](null, '', url);
      if (input.value !== state.q) input.value = state.q;
      sort.value = state.sort;
      scope.hidden = !state.q.trim();
      const size = state.theme.size + state.language.size;
      $('span', filterToggle).textContent = '(' + size + ')';

      // Count a facet before applying its own selections. The other facets still apply.
      const counts = {theme: new Map(), language: new Map()};
      function count(group, value) {
        for (const key of ['all', value]) group.set(key, (group.get(key) || 0) + 1);
      }
      const list = search(state.q, state.scope).filter(({repo}) => {
        const topic = !state.theme.size || state.theme.has(repo.theme) ||
          (repo.editorPick && state.theme.has('picks'));
        const language = !state.language.size || state.language.has(repo.languageKey);
        if (language) {
          count(counts.theme, repo.theme);
          if (repo.editorPick) counts.theme.set('picks', (counts.theme.get('picks') || 0) + 1);
        }
        if (topic) count(counts.language, repo.languageKey);
        return topic && language;
      });
      if (state.sort === 'stars-asc') list.sort((a, b) => a.repo.stars - b.repo.stars);
      if (state.sort === 'katalog') list.sort((a, b) => a.repo.idx - b.repo.idx);
      if (state.sort === 'name') list.sort((a, b) => a.repo.name.localeCompare(b.repo.name, lang));
      for (const btn of controls) {
        const [key, value] = Object.entries(btn.dataset)[0];
        if (counts[key]) {
          const active = value === 'all' ? !state[key].size : state[key].has(value);
          pressed(btn, active);
          $('span', btn).textContent = '(' + (counts[key].get(value) || 0) + ')';
        } else pressed(btn, state[key] === value);
      }
      $('b', countLabel).textContent = list.length;
      $('span', countLabel).textContent = list.length === 1 ? countLabel.dataset.one : countLabel.dataset.many;
      $('#emptyState').hidden = list.length > 0;
      reset.hidden = !list.length || (!size && !state.q);
      grid.classList.toggle('is-list', state.view === 'list');
      matches = new Map(list.map(match => [match.repo.slug, match]));
      const visible = list.map(({repo}) => {
        const row = rows.get(repo.slug);
        $('h2 a', row).href = repoHref(repo.slug) + suffix;
        displayVerdict(row);
        return row;
      });
      // Leave the statically rendered rows in place when their order hasn't changed.
      if (visible.length !== grid.childElementCount || visible.some((row, i) => grid.children[i] !== row)) {
        grid.replaceChildren(...visible);
      }
    }

    grid.addEventListener('click', event => {
      const button = event.target.closest('.verdict-toggle');
      if (!button) return;
      const row = button.closest('.repo-card');
      const slug = row.dataset.slug;
      expanded.set(slug, button.getAttribute('aria-expanded') !== 'true');
      displayVerdict(row);
    });
    filterToggle.addEventListener('click', () => {
      filterToggle.setAttribute('aria-expanded', String(filterToggle.getAttribute('aria-expanded') !== 'true'));
    });
    for (const button of $$('.expand')) {
      button.addEventListener('click', () => {
        const open = button.parentElement.classList.toggle('expanded');
        button.setAttribute('aria-expanded', String(open));
      });
    }
    for (const btn of controls) {
      btn.addEventListener('click', () => {
        const [key, value] = Object.entries(btn.dataset)[0];
        if (state[key] instanceof Set) {
          if (value === 'all') state[key].clear();
          else if (state[key].has(value)) state[key].delete(value);
          else state[key].add(value);
        } else state[key] = value;
        if (key === 'scope') expanded.clear();
        render('pushState');
      });
    }
    let editing = false;
    input.addEventListener('input', () => {
      expanded.clear();
      state.q = input.value;
      if (!state.q.trim()) state.scope = 'all';
      render(editing ? 'replaceState' : 'pushState');
      editing = true;
    });
    input.addEventListener('blur', () => { editing = false; });
    sort.addEventListener('change', () => {
      state.sort = sort.value;
      render('pushState');
    });
    for (const btn of [reset, $('#clearFilters')]) {
      btn.addEventListener('click', () => {
        expanded.clear();
        state.q = '';
        state.scope = 'all';
        state.theme.clear();
        state.language.clear();
        render('pushState');
        input.focus();
      });
    }
    window.addEventListener('popstate', () => {
      editing = false;
      expanded.clear();
      state = readState();
      render();
      restoreRow(false);
    });
    render();

    // Restore the corresponding row on explicit catalog links and browser Back.
    function restoreRow(checkReferrer) {
      const from = checkReferrer && document.referrer && new URL(document.referrer);
      const previous = from && from.origin === location.origin && from.pathname.match(/\/repos\/([^/]+)\/$/);
      const slug = history.state?.review || (location.hash === '#katalog' && previous?.[1]);
      const row = rows.get(slug);
      if (row?.isConnected) {
        $('h2 a', row).focus({preventScroll: true});
        row.scrollIntoView({block: 'nearest'});
      } else if (slug) input.focus();
    }
    window.addEventListener('pageshow', () => restoreRow(true));
    grid.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (link) history.replaceState({review: link.closest('.repo-card').dataset.slug}, '', location.href);
    });
  }

  function initPalette(openOnLoad) {
    const dialog = $('#palette');
    const input = $('#paletteInput');
    const list = $('#paletteList');
    const format = new Intl.NumberFormat(lang);
    let selected = 0;
    let opener;

    function render() {
      // Start from the catalog query. Edits here are a temporary global search,
      // so following a result and returning never overwrites the filtered list.
      const sameQuery = input.value === state.q;
      const results = search(input.value, sameQuery ? state.scope : 'all');
      const hrefSuffix = catalogParams().toString();
      const items = (input.value.trim() ? results : results.slice(0, 14)).map(({repo}, i) => {
        const a = document.createElement('a');
        a.className = 'pal-item';
        a.classList.toggle('is-selected', i === 0);
        a.href = repoHref(repo.slug) + (hrefSuffix ? '?' + hrefSuffix : '');
        for (const [cls, value] of [
          ['pal-title', repo.name], ['pal-sub', repo.subtitle],
          ['pal-meta', '★ ' + (repo.stars == null ? '—' : format.format(repo.stars))],
        ]) {
          const span = document.createElement('span');
          span.className = cls;
          span.textContent = value;
          a.append(span);
        }
        return a;
      });
      selected = 0;
      list.replaceChildren(...items);
      if (!items.length) list.textContent = list.dataset.empty;
      list.scrollTop = 0;
    }

    function select(i) {
      list.children[selected]?.classList.remove('is-selected');
      selected = i;
      const item = list.children[i];
      item.classList.add('is-selected');
      item.scrollIntoView({block: 'nearest'});
      if (document.activeElement !== input) item.focus({preventScroll: true});
    }
    function open(trigger) {
      closeMenu();
      opener = trigger || (document.activeElement === document.body ? $('.search-trigger') : document.activeElement);
      input.value = state.q;
      render();
      dialog.showModal();
      input.focus();
      input.select();
    }
    function close() {
      dialog.close();
      opener?.focus({preventScroll: true});
    }
    for (const btn of $$('[data-open-palette]')) btn.addEventListener('click', () => open(btn));
    $('[data-close-palette]').addEventListener('click', close);
    dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
    input.addEventListener('input', render);
    list.addEventListener('focusin', event => {
      const i = [...list.children].indexOf(event.target);
      if (i >= 0 && i !== selected) select(i);
    });
    window.addEventListener('pagehide', () => { if (dialog.open) close(); });
    document.addEventListener('keydown', event => {
      if (event.isComposing) return;
      const key = event.key;
      if ((event.metaKey || event.ctrlKey) && key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialog.open) close();
        else open();
      } else if (dialog.open) {
        const count = list.childElementCount;
        if (key === 'Escape') {
          event.preventDefault();
          close();
        } else if (key === 'Tab') {
          if (!count || (event.shiftKey && event.target === input) ||
              (!event.shiftKey && event.target === list.lastElementChild)) {
            event.preventDefault();
            (event.shiftKey && count ? list.lastElementChild : input).focus();
          }
        } else if (count && ['ArrowDown', 'ArrowUp'].includes(key)) {
          event.preventDefault();
          select((selected + (key === 'ArrowDown' ? 1 : -1) + count) % count);
        } else if (key === 'Enter' && event.target === input && count) {
          event.preventDefault();
          list.children[selected].click();
        }
      } else if (key === 'Escape') {
        closeMenu();
      } else if (!event.metaKey && !event.ctrlKey && !event.altKey &&
                 !event.target.closest('input, textarea, select, [contenteditable]')) {
        if (key === '/') {
          event.preventDefault();
          open();
        } else if (key.toLowerCase() === 'r' && repos.length) {
          event.preventDefault();
          const random = repos[Math.floor(Math.random() * repos.length)];
          location.assign(repoHref(random.slug) + updateLinks());
        }
      }
    });
    if (openOnLoad) open($('.search-trigger'));
  }

  function initTabs() {
    const tabs = $$('[role="tab"]');
    function activate(tab) {
      for (const btn of tabs) {
        btn.setAttribute('aria-selected', String(btn === tab));
        btn.tabIndex = btn === tab ? 0 : -1;
        document.getElementById(btn.getAttribute('aria-controls')).hidden = btn !== tab;
      }
      tab.focus();
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', event => {
        const size = tabs.length;
        const index = {ArrowLeft: (i + size - 1) % size, ArrowRight: (i + 1) % size, Home: 0, End: size - 1};
        if (Object.hasOwn(index, event.key)) {
          event.preventDefault();
          activate(tabs[index[event.key]]);
        }
      });
    });
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const area = document.createElement('textarea');
      const active = document.activeElement;
      area.value = text;
      area.className = 'sr-only';
      area.readOnly = true;
      document.body.append(area);
      try {
        area.select();
        return document.execCommand('copy');
      } catch {
        return false;
      } finally {
        area.remove();
        active.focus({preventScroll: true});
      }
    }
  }

  const status = $('#copyStatus');
  for (const btn of $$('[data-copy-link], [data-copy-target]')) {
    const label = $('span', btn);
    const original = label.textContent;
    let timer;
    btn.addEventListener('click', async () => {
      status.textContent = '';
      const value = btn.dataset.copyTarget ? $(btn.dataset.copyTarget).textContent.trim() : location.href;
      const ok = await copy(value);
      status.textContent = label.textContent = ok ? status.dataset.ok : status.dataset.error;
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = original; }, 2200);
    });
  }

  const openOnLoad = root.dataset.page === 'home' && new URLSearchParams(location.search).get('palette') === '1';
  if ($('#repoGrid')) initCatalog();
  else updateLinks();
  initPalette(openOnLoad);
  initTabs();
})();
