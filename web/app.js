/* global window, document, navigator, performance, IntersectionObserver, ResizeObserver */
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const DATA = window.__ARCHIVE__ || { repos: [], themes: [], themeOrder: [], totalStars: 0 };
  const REPOS = DATA.repos || [];
  const THEMES = DATA.themes || [];
  const THEME_BY_KEY = Object.fromEntries(THEMES.map((t) => [t.key, t]));
  // Tema alanları her kayıtta tekrar indirilmez, burada eklenir.
  for (const r of REPOS) {
    const t = THEME_BY_KEY[r.theme] || {};
    r.themeLabel = t.label; r.themeLabelEn = t.labelEn;
    r.colorDark = t.colorDark; r.rgbDark = t.rgbDark;
    r.colorLight = t.colorLight; r.rgbLight = t.rgbLight;
  }
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const nf = new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-US' : 'tr-TR');
  const fmtNum = (n) => (n ? nf.format(n) : '—');
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const escapeHtml = (s = '') =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const debounce = (fn, ms = 100) => {
    let t;
    return (...a) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...a), ms);
    };
  };
  const fold = (text = '') => String(text).toLowerCase().replace(/ı/g, 'i')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  const rootEl = document.documentElement;
  const PAGE = rootEl.dataset.page || 'home';
  const LANG = rootEl.dataset.lang === 'en' ? 'en' : 'tr';
  const isEn = () => LANG === 'en';
  // Carry only catalog fields, never arbitrary return URLs or saved repo IDs.
  function catalogSuffix() {
    const params = new URLSearchParams(location.search);
    const out = new URLSearchParams();
    for (const key of ['q', 'theme', 'sort', 'view']) {
      if (params.get(key)) out.set(key, params.get(key));
    }
    return out.size ? '?' + out : '';
  }
  const repoHref = slug => (isEn() ? `/en/repos/${slug}/` : `/repos/${slug}/`) + catalogSuffix();
  // Arama kutusuna girilince bir kez kurulur; aramayan ziyaretçi bedelini ödemez.
  let searchCache = null;
  const searchIndex = () => searchCache ||= REPOS.map(r => ({
    r, name: fold(r.name), slug: fold(r.slug),
    text: fold([r.name, r.slug, r.url?.split('/')[3], r.subtitle,
      r.themeLabel, r.themeLabelEn, r.language, r.summary, r.verdict_use].join(' '))
  }));

  function searchRepos(value) {
    const q = fold(value.trim());
    if (!q) return REPOS.slice();
    const terms = q.split(/\s+/);
    const rank = ({name, slug}) => {
      if (name === q || slug === q) return 0;
      if (terms.includes(name) || terms.includes(slug)) return 1;
      if (name.startsWith(terms[0]) || slug.startsWith(terms[0])) return 2;
      return 3;
    };
    return searchIndex().filter(({text}) => terms.every(term => text.includes(term)))
      .sort((a,b) => rank(a) - rank(b)).map(({r}) => r);
  }
  const STR = {
    tr: {
      yes: 'Kullan',
      no: 'Kullanma',
      openCta: 'Analizi aç',
      allArchive: 'Tüm arşiv',
      reviews: 'analiz',
      filterPrefix: 'Filtre:',
      noLicense: 'Lisans yok',
      noMatch: 'Eşleşen bir depo bulunamadı.',
      copied: 'Kopyalandı ✓',
      copyErr: 'Kopyalanamadı',
      tagline: 'Yıldızlamadan önce oku.',
      nav_vitrin: 'Vitrin',
      nav_katalog: 'Katalog',
      nav_yontem: 'Yöntem',
      search_btn: 'Ara',
      pal_ph: 'Depo, tema ya da problem ara…',
      pal_nav: 'gez',
      pal_open: 'aç',
      pal_rand: 'rastgele',
      pal_note: `${REPOS.length} analiz · Star Signal`,
      foot_desc: 'Tek tek okunmuş açık kaynak depo arşivi. Yıldız sayısına değil, ne işe yaradığına bakıyoruz.',
      foot_links: 'Bağlantılar',
      foot_gh: 'GitHub deposu ↗',
      foot_meta: `${REPOS.length} analiz · 14 tema · Türkçe · <span class="foot-ver">Star Signal · yapı 7.3</span>`,
      foot_src: 'Kaynak: <code>repos/*.md</code> · <span class="foot-joke">yıldız sayısı bir öneri değildir</span>',
      to_top: 'Yukarı dön',
    },
    en: {
      yes: 'Ship',
      no: 'Skip',
      openCta: 'Open review',
      allArchive: 'All repos',
      reviews: 'reviews',
      filterPrefix: 'Filter:',
      noLicense: 'No license',
      noMatch: 'No matching repository found.',
      copied: 'Copied ✓',
      copyErr: 'Copy failed',
      tagline: 'Read before you star.',
      nav_vitrin: 'Featured',
      nav_katalog: 'Catalog',
      nav_yontem: 'Method',
      search_btn: 'Search',
      pal_ph: 'Search repo, theme, or problem…',
      pal_nav: 'move',
      pal_open: 'open',
      pal_rand: 'random',
      pal_note: `${REPOS.length} reviews · Star Signal`,
      foot_desc: 'Hand-reviewed open-source archive. We look at utility, not hype.',
      foot_links: 'Links',
      foot_gh: 'GitHub repository ↗',
      foot_meta: `${REPOS.length} reviews · 14 themes · EN/TR · <span class="foot-ver">Star Signal · yapı 7.3</span>`,
      foot_src: 'Source: <code>repos/*.md</code> · <span class="foot-joke">stars are not a recommendation</span>',
      to_top: 'Back to top',
    },
  };
  const S = () => STR[LANG] || STR.tr;
  const repoThemeLabel = (r) => (isEn() ? r.themeLabelEn || r.themeLabel : r.themeLabel);
  const themeLabelOf = (t) => (isEn() ? t.labelEn || t.label : t.label);
  const isLight = () => rootEl.dataset.theme !== 'dark';
  const themeColor = (meta) => {
    if (!meta) return { color: isLight() ? '#a66217' : '#e8b668', rgb: isLight() ? '166,98,23' : '232,182,104' };
    return isLight()
      ? { color: meta.colorLight || '#a66217', rgb: meta.rgbLight || '166,98,23' }
      : { color: meta.colorDark || '#e8b668', rgb: meta.rgbDark || '232,182,104' };
  };
  const accentStyle = (r) => `--ad:${r.colorDark};--al:${r.colorLight};--rd:${r.rgbDark};--rl:${r.rgbLight}`;

  function hashStr(str = '') {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }


  /* ------------------------------------------------------------------ */
  /* Language Switcher (TR: / & /repos/ · EN: /en/ & /en/repos/)         */
  /* ------------------------------------------------------------------ */
  function initLang() {
    if (PAGE === 'detail') {
      for (const link of $$('a[href$="#katalog"], a.mini-card')) link.search = catalogSuffix();
    }
    try {
      localStorage.setItem('go-lang', LANG);
    } catch (e) { /* ignore */ }

    $$('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.setLang === 'en' ? 'en' : 'tr';
        if (next === LANG) return;
        try {
          localStorage.setItem('go-lang', next);
        } catch (e) { /* ignore */ }

        const bodyData = document.body?.dataset || {};
        const slug = bodyData.slug;
        const hash = catalogSuffix() + location.hash;
        if (PAGE === 'detail' && slug) {
          window.location.href = (next === 'en' ? `/en/repos/${slug}/` : `/repos/${slug}/`) + hash;
        } else if (bodyData.altTr || bodyData.altEn) {
          window.location.href = (next === 'en' ? bodyData.altEn || '/en/' : bodyData.altTr || '/') + hash;
        } else {
          window.location.href = (next === 'en' ? '/en/' : '/') + hash;
        }
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Theme (light default, dark optional, persisted in go-theme)         */
  /* ------------------------------------------------------------------ */
  function initTheme() {
    const btns = $$('[data-theme-toggle]');
    const sync = () => {
      const light = isLight();
      btns.forEach((b) => {
        b.setAttribute('aria-pressed', String(!light));
        b.setAttribute('aria-label', light ? 'Koyu temaya geç' : 'Açık temaya geç');
      });
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', light ? '#f4efe6' : '#0a0d12');
    };
    sync();
    btns.forEach((btn) =>
      btn.addEventListener('click', () => {
        const swap = () => {
          rootEl.dataset.theme = isLight() ? 'dark' : 'light';
          try {
            localStorage.setItem('go-theme', rootEl.dataset.theme);
          } catch (e) { /* ignore */ }
          sync();
          document.dispatchEvent(new CustomEvent('archive:themechange'));
        };
        if (REDUCED || !document.startViewTransition) { swap(); return; }
        // Gün batımı: yeni tema düğmeden yayılır
        const r = btn.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        rootEl.classList.add('is-sunset');
        const vt = document.startViewTransition(swap);
        vt.ready.then(() => rootEl.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
          { duration: 620, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
        )).catch(() => {});
        vt.finished.finally(() => rootEl.classList.remove('is-sunset'));
      })
    );
  }

  /* ------------------------------------------------------------------ */
  /* Scroll Chrome, Back-to-top, Reveal, Counters                        */
  /* ------------------------------------------------------------------ */
  function initScrollChrome() {
    const head = $('#siteHead');
    const native = window.CSS?.supports?.('animation-timeline: scroll()');
    const progress = native && !REDUCED ? null : $('#readProgress');
    let ticking = false;
    const apply = () => {
      const y = window.scrollY || 0;
      if (head) head.classList.toggle('is-scrolled', y > 18);
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${(max > 0 ? clamp(y / max) * 100 : 0).toFixed(2)}%`;
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        apply();
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', debounce(apply, 140), { passive: true });
    apply();
  }

  function initBackToTop() {
    $$('[data-to-top]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
      });
    });
  }

  function initReveal() {
    const els = $$('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || REDUCED) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px 8% 0px', threshold: 0.01 }
    );
    els.forEach((el) => io.observe(el));
  }

  function initCounters() {
    const els = $$('[data-count]');
    if (!els.length) return;
    const renderVal = (el, v) => {
      if (el.dataset.compact) {
        const m = v / 1e6;
        el.textContent = isEn()
          ? m.toLocaleString('en-US', { maximumFractionDigits: 1 }) + 'M'
          : m.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' Mn';
      } else {
        el.textContent = nf.format(Math.round(v));
      }
    };
    if (REDUCED) {
      els.forEach((el) => renderVal(el, Number(el.dataset.count)));
      return;
    }
    els.forEach((el) => {
      const target = Number(el.dataset.count) || 0;
      const start = performance.now() + 180;
      const dur = 920;
      const step = (now) => {
        const p = clamp((now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        renderVal(el, target * eased);
        if (p < 1) requestAnimationFrame(step);
        else renderVal(el, target);
      };
      requestAnimationFrame(step);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Hero Title Subtle Magnetic Scatter                                  */
  /* ------------------------------------------------------------------ */
  function initHeroScatter() {
    if (REDUCED || !FINE_POINTER) return;
    const title = $('.hero-title');
    if (!title) return;
    const spans = $$('.line > span', title);
    const chars = [];
    spans.forEach((span) => {
      const walk = (node) => {
        if (node.nodeType === 3) {
          const frag = document.createDocumentFragment();
          for (const ch of node.nodeValue) {
            if (ch === ' ') {
              frag.appendChild(document.createTextNode(' '));
            } else {
              const s = document.createElement('span');
              s.className = 'ch';
              s.textContent = ch;
              frag.appendChild(s);
              chars.push(s);
            }
          }
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === 1) {
          Array.from(node.childNodes).forEach(walk);
        }
      };
      walk(span);
    });

    title.addEventListener('mousemove', (e) => {
      for (const ch of chars) {
        const r = ch.getBoundingClientRect();
        const cx = r.left + r.width * 0.5;
        const cy = r.top + r.height * 0.5;
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) {
          const f = (1 - dist / 110) * 11;
          ch.style.transform = `translate3d(${((dx / (dist || 1)) * f).toFixed(1)}px, ${((dy / (dist || 1)) * f).toFixed(1)}px, 0)`;
        } else if (ch.style.transform) {
          ch.style.transform = '';
        }
      }
    });
    title.addEventListener('mouseleave', () => {
      for (const ch of chars) ch.style.transform = '';
    });
  }

  /* ------------------------------------------------------------------ */
  /* Lightweight Ambient Aurora Canvas (30fps cap, low-res)              */
  /* ------------------------------------------------------------------ */
  function initAurora() {
    const canvas = $('#aurora') || $('#detailAurora');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let visible = true;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(160, Math.round(rect.width * 0.35));
      h = Math.max(100, Math.round(rect.height * 0.35));
      canvas.width = w;
      canvas.height = h;
    };
    resize();
    window.addEventListener('resize', debounce(resize, 180), { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      }).observe(canvas);
    }

    let last = 0;
    const draw = (now) => {
      requestAnimationFrame(draw);
      if (!visible) return;
      if (behindPalette() || now - last < 80) return; // çok yavaş bir geçiş, 12 kare yeter
      last = now;
      const t = now * 0.00035;
      ctx.clearRect(0, 0, w, h);

      const light = isLight();
      const blobs = light
        ? [
            { x: w * (0.72 + Math.sin(t) * 0.1), y: h * (0.28 + Math.cos(t * 0.8) * 0.1), r: w * 0.45, c: 'rgba(197,122,34,0.14)' },
            { x: w * (0.25 + Math.cos(t * 0.7) * 0.08), y: h * (0.7 + Math.sin(t * 0.9) * 0.08), r: w * 0.38, c: 'rgba(29,107,69,0.08)' },
          ]
        : [
            { x: w * (0.72 + Math.sin(t) * 0.1), y: h * (0.28 + Math.cos(t * 0.8) * 0.1), r: w * 0.48, c: 'rgba(232,182,104,0.16)' },
            { x: w * (0.24 + Math.cos(t * 0.7) * 0.08), y: h * (0.68 + Math.sin(t * 0.9) * 0.08), r: w * 0.42, c: 'rgba(100,184,240,0.11)' },
          ];
      for (const b of blobs) {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, b.c);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
    };
    if (REDUCED) draw(0);
    else requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------ */
  /* Ortak gök düzeni: tema kümeleri + takımyıldızı çizgileri            */
  /* ------------------------------------------------------------------ */
  let skyCache = null;
  const buildSky = () => {
    const groups = THEMES.map((t) => ({
      key: t.key,
      meta: t,
      list: REPOS.filter((r) => r.theme === t.key).sort((a, b) => (b.stars || 0) - (a.stars || 0)),
    })).filter((g) => g.list.length).sort((a, b) => b.list.length - a.list.length);
    groups.forEach((g, i) => {
      g.r = Math.sqrt(g.list.length) + 1.5;
      g.label = { dx: 0, dy: 0, fits: false, ready: false };
      const a = i * 2.39996;
      g.x = Math.cos(a) * Math.sqrt(i) * 7;
      g.y = Math.sin(a) * Math.sqrt(i) * 7;
    });
    for (let step = 0; step < 420; step++) {
      for (const g of groups) { g.x *= 0.985; g.y *= 0.985; }
      for (let i = 0; i < groups.length; i++) for (let j = i + 1; j < groups.length; j++) {
        const a = groups[i], b = groups[j];
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01;
        const over = a.r + b.r + 2.4 - d;
        if (over > 0) {
          const k = over / d / 2;
          a.x -= dx * k; a.y -= dy * k; b.x += dx * k; b.y += dy * k;
        }
      }
    }
    const x0 = Math.min(...groups.map((g) => g.x - g.r)), x1 = Math.max(...groups.map((g) => g.x + g.r));
    const y0 = Math.min(...groups.map((g) => g.y - g.r)), y1 = Math.max(...groups.map((g) => g.y + g.r));
    const sx = 2 / (x1 - x0 || 1), sy = 2 / (y1 - y0 || 1);
    const stars = [];
    groups.forEach((g) => {
      const mx = g.x, my = g.y;
      g.cx = (mx - (x0 + x1) / 2) * sx; g.cy = (my - (y0 + y1) / 2) * sy;
      g.rx = g.r * sx; g.ry = g.r * sy;
      g.stars = g.list.map((repo, i) => {
        const rng = mulberry32(hashStr(repo.slug));
        const rad = Math.sqrt((i + 0.6) / g.list.length) * (0.86 + rng() * 0.16);
        const ang = i * 2.39996 + rng() * 0.9 + hashStr(g.key) % 6;
        const mag = Math.log10(Math.max(10, repo.stars || 10));
        const s = {
          repo, g, mag,
          ux: g.cx + Math.cos(ang) * rad * g.rx, uy: g.cy + Math.sin(ang) * rad * g.ry,
          r: clamp(0.9 + (mag - 2) * 0.95, 1.2, 4.6),
          phase: rng() * 6.28, speed: 0.7 + rng() * 1.2, rnd: rng(), rnd2: rng(),
        };
        stars.push(s);
        return s;
      });
      // En parlak yıldızlardan geçen en kısa ağ
      const pool = g.stars.slice(0, Math.min(9, g.stars.length));
      g.edges = [];
      const inTree = pool.slice(0, 1), rest = pool.slice(1);
      while (rest.length) {
        let best = null;
        for (const a of inTree) rest.forEach((b, j) => {
          const d = Math.hypot(a.ux - b.ux, a.uy - b.uy);
          if (!best || d < best.d) best = { a, b, j, d };
        });
        g.edges.push([best.a, best.b]);
        inTree.push(rest.splice(best.j, 1)[0]);
      }
    });
    return { groups, stars };
  };
  // Yalnız gökyüzü çizilecek sayfada hesaplanır.
  const SKY = {
    get groups() { return (skyCache ||= buildSky()).groups; },
    get stars() { return (skyCache ||= buildSky()).stars; },
  };
  const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const motionPaused = () => REDUCED || rootEl.dataset.motion === 'paused';
  // Arama açıkken arkadaki sahneler durur; bulanık zemin yeniden hesaplanmaz.
  const behindPalette = () => rootEl.classList.contains('has-palette');
  const inkRgb = () => (isLight() ? '23,21,18' : '242,234,216');
  const brassRgb = () => (isLight() ? '166,98,23' : '232,182,104');

  // Gravür yıldız: dört uzun, dört kısa kol
  function starPath(ctx, x, y, r, rot = 0) {
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const len = i % 2 ? r * 0.3 : i % 4 ? r * 0.58 : r;
      const a = rot + (i / 16) * Math.PI * 2 - Math.PI / 2;
      ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * len, y + Math.sin(a) * len);
    }
    ctx.closePath();
  }

  function initMotionToggle() {
    const btn = $('#motionToggle');
    if (!btn) return;
    if (REDUCED) { btn.hidden = true; return; }
    const labels = isEn() ? ['Pause motion', 'Play motion'] : ['Hareketi durdur', 'Hareketi başlat'];
    btn.addEventListener('click', () => {
      const paused = rootEl.dataset.motion !== 'paused';
      rootEl.dataset.motion = paused ? 'paused' : '';
      btn.textContent = labels[Number(paused)];
      document.dispatchEvent(new CustomEvent('archive:motion'));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Levha I: hero gökyüzü                                               */
  /* ------------------------------------------------------------------ */
  function initStarMap() {
    const canvas = $('#starMap');
    const stage = $('#obsStage');
    const hero = $('.hero');
    const tip = $('#starTip');
    if (!canvas || !stage || !SKY.stars.length) return;
    const ctx = canvas.getContext('2d');
    const { groups, stars } = SKY;
    const TXT = isEn()
      ? { days: 'days since last commit', stars: 'GitHub stars', today: 'today' }
      : { days: 'son commit\'ten bu yana geçen gün', stars: 'GitHub yıldızı', today: 'bugün' };

    let w = 0, h = 0, wide = false, geo = {}, ring = null, dust = null;
    let mode = 'sky', focus = null, peek = null, hovered = null, inside = false, visible = true;
    let morph = null;
    const cam = { x: 0, y: 0, k: 1 };
    let camTween = null;
    const par = { x: 0, y: 0, tx: 0, ty: 0 };
    let tour = null, nextTour = 0, shooter = null, nextShoot = 0;
    let birth = performance.now() + 120;
    let sharp = 2, cost = 0;
    let last = 0;

    const layout = {
      sky: (s) => [geo.cx + s.ux * geo.rx, geo.cy + s.uy * geo.ry],
      mag: (s) => s.magPos,
      age: (s) => s.agePos,
    };
    const ageRadius = (d) => 0.1 + 0.9 * Math.min(1, Math.log1p(d) / Math.log1p(1100));

    function computeLayouts() {
      const lo = Math.log10(100), hi = Math.log10(Math.max(...stars.map((s) => s.repo.stars || 10)));
      const bins = {}, step = geo.rx * 2 / 44;
      stars.forEach((s) => {
        const f = clamp((s.mag - lo) / (hi - lo));
        const b = Math.round(f * 43);
        (bins[b] ||= []).push(s);
      });
      const tallest = Math.max(...Object.values(bins).map((b) => b.length));
      const gap = Math.min(11, (geo.ry * 1.75) / tallest);
      Object.entries(bins).forEach(([b, list]) => list
        .sort((p, q) => p.repo.theme.localeCompare(q.repo.theme))
        .forEach((s, i) => { s.magPos = [geo.cx - geo.rx + (Number(b) + 0.5) * step, geo.cy + geo.ry * 0.86 - i * gap]; }));
      geo.lo = lo; geo.hi = hi;
      let acc = 0;
      groups.forEach((g) => {
        const span = g.stars.length / stars.length;
        g.stars.forEach((s) => {
          const age = s.repo.age ?? 1100;
          const a = (acc + span * (0.06 + s.rnd * 0.88)) * Math.PI * 2 - Math.PI / 2;
          const rad = clamp(ageRadius(age) + (s.rnd2 - 0.5) * (age < 2 ? 0.2 : 0.05), 0.05, 1);
          s.agePos = [geo.cx + Math.cos(a) * rad * geo.R, geo.cy + Math.sin(a) * rad * geo.R];
        });
        acc += span;
      });
    }

    function prerender() {
      const dpr = canvas.width / w;
      const R = geo.ring;
      ring = document.createElement('canvas');
      ring.width = ring.height = Math.ceil((R * 2 + 4) * dpr);
      const c = ring.getContext('2d');
      c.scale(dpr, dpr); c.translate(R + 2, R + 2);
      const ink = inkRgb(), brass = brassRgb();
      c.lineWidth = 1;
      [1, 0.985, 0.915].forEach((f, i) => {
        c.strokeStyle = `rgba(${brass},${i === 1 ? 0.28 : 0.5})`;
        c.beginPath(); c.arc(0, 0, R * f, 0, 7); c.stroke();
      });
      c.fillStyle = `rgba(${brass},.85)`;
      c.font = '500 10px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      for (let d = 0; d < 360; d += 2) {
        c.save(); c.rotate((d * Math.PI) / 180);
        c.strokeStyle = `rgba(${brass},${d % 10 ? 0.32 : 0.7})`;
        c.beginPath(); c.moveTo(0, -R * 0.915); c.lineTo(0, -R * (d % 30 === 0 ? 0.965 : d % 10 ? 0.93 : 0.945)); c.stroke();
        if (d % 30 === 15 || d % 30 === 0) c.fillText(d % 30 ? '✦' : `${d}°`, 0, -R * (d % 30 ? 0.94 : 0.968));
        c.restore();
      }
      // Usturlap ağı: merkezden kaçık tutulum halkası ve kolları
      c.strokeStyle = `rgba(${brass},.3)`;
      c.beginPath(); c.arc(0, -R * 0.24, R * 0.62, 0, 7); c.stroke();
      c.beginPath(); c.arc(0, -R * 0.24, R * 0.6, 0, 7); c.stroke();
      c.strokeStyle = `rgba(${ink},.07)`;
      for (let d = 0; d < 180; d += 15) {
        c.save(); c.rotate((d * Math.PI) / 180);
        c.beginPath(); c.moveTo(0, -R * 0.915); c.lineTo(0, R * 0.915); c.stroke(); c.restore();
      }
      // Noktalama Samanyolu
      dust = document.createElement('canvas');
      dust.width = canvas.width; dust.height = canvas.height;
      const q = dust.getContext('2d');
      q.scale(dpr, dpr);
      const rng = mulberry32(474);
      const n = Math.round(w * 1.5);
      for (let i = 0; i < n; i++) {
        const t = rng();
        const spread = (rng() + rng() + rng() - 1.5) * h * 0.34;
        const x = t * w, y = h * (0.98 - 0.86 * t) + spread + Math.sin(t * 9) * 26;
        q.fillStyle = `rgba(${rng() > 0.7 ? brass : ink},${(0.08 + rng() * 0.2).toFixed(2)})`;
        q.fillRect(x, y, 1.1, 1.1);
      }
    }

    // Her ad kendi kümesine bitişik kalır; komşuya en az değen yeri seçer, sığmazsa yazılmaz
    const labelFont = (on) => `italic ${on ? 560 : 460} ${wide ? 15 : 11.5}px Fraunces, serif`;
    function placeLabels() {
      const size = wide ? 15 : 11.5;
      const placed = [];
      // Geniş ekranda adlar, soldaki metin ve düğmelerin bittiği yerden başlar
      const edge = stage.getBoundingClientRect().left;
      const from = wide ? Math.max(...$$('.hero-actions > *, .hero-lede').map((el) => el.getBoundingClientRect().right)) - edge + 6 : 6;
      const dots = stars.map((s) => ({ g: s.g, x: geo.cx + s.ux * geo.rx, y: geo.cy + s.uy * geo.ry, r: s.r * (s.r > 3.55 ? 2 : 1) * (wide ? 1 : 0.72) + 1 }));
      ctx.font = labelFont(true);
      for (const g of groups) {
        const half = ctx.measureText(themeLabelOf(g.meta)).width / 2 + 4;
        const x0 = geo.cx + g.cx * geo.rx, y0 = geo.cy + g.cy * geo.ry, ry = g.ry * geo.ry, rx = g.rx * geo.rx;
        const close = dots.filter((d) => Math.abs(d.x - x0) < half + rx + 90 && Math.abs(d.y - y0) < ry + 36);
        let best = null;
        for (const [side, cost] of [[1, 0], [-1, 14]]) for (const step of [0, 4, 8]) for (const push of [0, 0.25, -0.25, 0.5, -0.5]) {
          const x = clamp(x0 + push * rx, from + half, w - half - 6);
          const y = side > 0 ? y0 + ry + size * 0.6 + step : y0 - ry - 5 - step;
          const box = { l: x - half, r: x + half, t: y - size * 0.95, b: y + size * 0.4 };
          let score = cost + step * 0.12 + Math.abs(x - x0) / 14;
          for (const p of placed) if (box.l < p.r && box.r > p.l && box.t < p.b && box.b > p.t) score += 1000;
          for (const d of close) if (d.x + d.r > box.l && d.x - d.r < box.r && d.y + d.r > box.t && d.y - d.r < box.b) score += d.g === g ? 1.5 : 4;
          if (box.t < (wide ? 96 : 4) || box.b > (wide ? geo.floor + 22 : h - 4)) score += 500;
          if (!best || score < best.score) best = { score, x, y, box };
        }
        const fits = best.score < 500;
        if (fits) placed.push(best.box);
        g.label = { dx: best.x - x0, dy: best.y - y0, fits, ready: true };
      }
    }

    function resize() {
      const rect = stage.getBoundingClientRect();
      w = Math.max(260, rect.width); h = Math.max(260, rect.height);
      wide = window.innerWidth > 1120;
      const dpr = Math.min(window.devicePixelRatio || 1, sharp);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      // Harita, üst bar ile alttaki düğmeler arasına sığar
      const top = 104;
      const floor = wide ? $('.hero-controls').getBoundingClientRect().top - rect.top - 34 : h;
      const rx = wide ? Math.min(w * 0.25, 470) : w * 0.45;
      const ry = wide ? Math.min((floor - top) / 2, 380) : h * 0.42;
      geo = { cx: wide ? w - rx - Math.max(48, w * 0.045) : w / 2, cy: wide ? (top + floor) / 2 : h * 0.49, rx, ry };
      geo.left = geo.cx - rx;
      geo.floor = floor;
      geo.R = Math.min(rx, ry) - 16;
      geo.ring = Math.max(rx, ry) * (wide ? 1.2 : 1.04);
      computeLayouts();
      // Yazı tipi gelmeden ölçmek boşuna olur; adlar zaten açılıştan bir saniye sonra belirir
      if (!document.fonts || document.fonts.status === 'loaded') placeLabels();
      prerender(); draw(performance.now(), true);
    }

    const placeAt = (s, now) => {
      let p = layout[mode](s);
      if (morph) {
        const t = easeIO(clamp((now - morph.start - s.rnd * 260) / 860));
        const a = layout[morph.from](s);
        p = [a[0] + (p[0] - a[0]) * t, a[1] + (p[1] - a[1]) * t];
      }
      const depth = (s.r - 1.2) / 3.4;
      return [
        geo.cx + (p[0] - geo.cx - cam.x) * cam.k + par.x * (3 + depth * 11),
        geo.cy + (p[1] - geo.cy - cam.y) * cam.k + par.y * (3 + depth * 11),
      ];
    };
    // Metnin arkasında yıldızlar söner
    const veil = (x) => (wide ? 0.05 + 0.95 * easeOut(clamp((x - geo.left + 50) / 60)) : 1);

    function flyTo(g) {
      focus = g;
      const to = g ? { x: g.cx * geo.rx, y: g.cy * geo.ry, k: clamp(0.72 / Math.max(g.rx, g.ry), 1.5, 3) } : { x: 0, y: 0, k: 1 };
      if (motionPaused()) { Object.assign(cam, to); camTween = null; draw(performance.now(), true); }
      else camTween = { from: { ...cam }, to, start: performance.now() };
      $$('[data-sky-theme]').forEach((p) => {
        const on = Boolean(g) && p.dataset.skyTheme === g.key;
        p.classList.toggle('is-active', on);
        p.setAttribute('aria-pressed', String(on));
      });
      tour = null; nextTour = performance.now() + 1100;
      if (!hovered) showTip(null);
    }

    function setMode(next) {
      if (next === mode) return;
      if (focus) flyTo(null);
      const now = performance.now();
      morph = motionPaused() ? null : { from: mode, start: now };
      mode = next; tour = null; nextTour = now + 1700; showTip(null);
      $$('[data-sky-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.skyMode === mode)));
      if (!morph) draw(now, true);
    }

    let tipStar = null;
    function showTip(s) {
      if (!tip) return;
      tipStar = s;
      if (!s) { tip.hidden = true; return; }
      const r = s.repo;
      tip.innerHTML = `
        <div class="st-top"><span class="st-theme" style="--st-c:${themeColor(THEME_BY_KEY[r.theme]).color}"><i></i>${escapeHtml(repoThemeLabel(r))}</span><span>★ ${fmtNum(r.stars)}</span></div>
        <strong class="st-name">${escapeHtml(r.name)}</strong>
        <p class="st-verdict is-use"><b>${escapeHtml(S().yes)}</b>${escapeHtml(r.verdict_use)}</p>
        <p class="st-verdict is-skip"><b>${escapeHtml(S().no)}</b>${escapeHtml(r.verdict_skip)}</p>`;
      tip.hidden = false;
      tip.style.animation = 'none'; void tip.offsetWidth; tip.style.animation = '';
      moveTip();
    }
    function moveTip() {
      if (!tipStar || !tipStar.p) return;
      const [x, y] = tipStar.p;
      const half = tip.offsetWidth / 2 + 10;
      const below = y < tip.offsetHeight + (wide ? 122 : 34);
      tip.classList.toggle('is-below', below);
      const left = clamp(x, half, w - half);
      tip.style.left = `${left}px`; tip.style.top = `${y}px`;
      tip.style.setProperty('--nib', `${clamp(x - left, -half + 26, half - 26)}px`);
    }

    function drawScales(now) {
      const ink = inkRgb(), brass = brassRgb();
      const a = morph ? clamp((now - morph.start - 300) / 700) : 1;
      ctx.font = '500 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = `rgba(${ink},${0.7 * a})`;
      ctx.strokeStyle = `rgba(${brass},${0.45 * a})`;
      if (mode === 'mag') {
        const y = geo.cy + geo.ry * 0.93;
        ctx.beginPath(); ctx.moveTo(geo.cx - geo.rx, y); ctx.lineTo(geo.cx + geo.rx, y); ctx.stroke();
        [100, 1000, 10000, 100000].forEach((v) => {
          const x = geo.cx - geo.rx + ((Math.log10(v) - geo.lo) / (geo.hi - geo.lo)) * geo.rx * 2;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 6); ctx.stroke();
          ctx.fillText(nf.format(v), x, y + 20);
        });
        ctx.textAlign = 'right';
        ctx.fillText(`${TXT.stars} →`, geo.cx + geo.rx, y - 8);
      } else if (mode === 'age') {
        [7, 30, 90, 365].forEach((d) => {
          const r = ageRadius(d) * geo.R;
          ctx.setLineDash(d === 365 ? [] : [2, 5]);
          ctx.beginPath(); ctx.arc(geo.cx, geo.cy, r, 0, 7); ctx.stroke();
          ctx.setLineDash([]);
          const label = String(d);
          const tw = ctx.measureText(label).width + 8;
          ctx.save(); ctx.fillStyle = getComputedStyle(rootEl).getPropertyValue('--bg'); ctx.globalAlpha = a;
          ctx.fillRect(geo.cx - tw / 2, geo.cy + r - 7, tw, 14); ctx.restore();
          ctx.fillText(label, geo.cx, geo.cy + r + 4);
        });
        ctx.fillText(TXT.days, geo.cx, geo.cy + geo.R + 18);
      }
    }

    function draw(now, force = false) {
      const dpr = canvas.width / w;
      const light = isLight();
      const ink = inkRgb(), brass = brassRgb();
      const still = REDUCED;
      const born = still ? 1 : clamp((now - birth) / 1600);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (ring) {
        const size = ring.width / dpr;
        ctx.save();
        ctx.translate(geo.cx + par.x * 2, geo.cy + par.y * 2);
        ctx.rotate((still ? 0 : now * 0.000018) - (1 - easeOut(born)) * 0.5);
        const z = 1 + (cam.k - 1) * 0.12;
        ctx.scale(z, z);
        ctx.globalAlpha = (mode === 'mag' ? 0.3 : 0.9) * easeOut(born);
        ctx.drawImage(ring, -size / 2, -size / 2, size, size);
        ctx.restore();
        // Halka, yazıların ve düğmelerin arkasına girmeden söner
        if (wide) {
          ctx.save();
          ctx.globalCompositeOperation = 'destination-out';
          const left = ctx.createLinearGradient(geo.left - 60, 0, geo.left + 20, 0);
          const low = ctx.createLinearGradient(0, geo.floor - 12, 0, geo.floor + 26);
          left.addColorStop(0, '#000'); left.addColorStop(1, 'rgba(0,0,0,0)');
          low.addColorStop(0, 'rgba(0,0,0,0)'); low.addColorStop(1, '#000');
          // Yalnız halkanın değdiği alan silinir
          const start = Math.max(0, geo.cx - geo.ring * z - 12);
          ctx.fillStyle = left; ctx.fillRect(start, 0, geo.left + 20 - start, h);
          ctx.fillStyle = low; ctx.fillRect(start, geo.floor - 12, w - start, h - geo.floor + 12);
          ctx.restore();
        }
      }
      if (dust) { ctx.globalAlpha = born; ctx.drawImage(dust, par.x * 3, par.y * 3, w, h); ctx.globalAlpha = 1; }
      if (camTween) {
        const t = clamp((now - camTween.start) / 900), e = easeIO(t);
        for (const k of ['x', 'y', 'k']) cam[k] = camTween.from[k] + (camTween.to[k] - camTween.from[k]) * e;
        if (t === 1) camTween = null;
      }
      if (morph && now - morph.start > 1140) morph = null;
      for (const s of stars) s.p = placeAt(s, now);

      const active = hovered?.g || peek || focus || (tour ? tour.star.g : null);
      const strong = hovered?.g || peek || focus;

      // Takımyıldızı çizgileri
      if (mode === 'sky' && !morph) {
        groups.forEach((g, gi) => {
          const t = still ? 1 : clamp((now - birth - 500 - gi * 60) / 700);
          if (!t) return;
          const flash = still ? 0 : 0.35 * (1 - clamp((now - birth - 1500 - gi * 60) / 900));
          const on = g === active;
          const rgb = themeColor(g.meta).rgb;
          ctx.lineWidth = on ? 1.4 : 0.9;
          for (const [a, b] of g.edges) {
            const al = (on ? 0.75 : strong ? 0.1 : 0.26 + flash) * Math.min(veil(a.p[0]), veil(b.p[0]));
            ctx.strokeStyle = `rgba(${rgb},${al.toFixed(3)})`;
            ctx.beginPath(); ctx.moveTo(a.p[0], a.p[1]);
            ctx.lineTo(a.p[0] + (b.p[0] - a.p[0]) * easeOut(t), a.p[1] + (b.p[1] - a.p[1]) * easeOut(t));
            ctx.stroke();
          }
        });
      }

      // Yıldızlar
      groups.forEach((g, gi) => {
        const { rgb, color } = themeColor(g.meta);
        const dim = strong && g !== active ? 0.2 : 1;
        for (const s of g.stars) {
          const t = still ? 1 : easeOut(clamp((now - birth - gi * 55 - s.rnd * 320) / 560));
          if (!t) continue;
          const [x, y] = s.p;
          if (x < -20 || x > w + 20 || y < -20 || y > h + 20) continue;
          const al = veil(x) * dim * t;
          const pulse = still ? 0 : Math.sin(now * 0.001 * s.speed + s.phase);
          const near = inside && !hovered ? clamp(1 - Math.hypot(x - geo.px, y - geo.py) / 110) : 0;
          const r = s.r * (wide ? 1 : 0.72) * (0.4 + 0.6 * t) * (1 + pulse * 0.07 + near * 0.5) * (1 + (cam.k - 1) * 0.35) * (s === hovered ? 1.5 : 1);
          ctx.fillStyle = color;
          if (s.r > 3.55) {
            ctx.globalAlpha = al * 0.13; ctx.beginPath(); ctx.arc(x, y, r * 2.7, 0, 7); ctx.fill();
            ctx.globalAlpha = al; starPath(ctx, x, y, r * 2.15, pulse * 0.06); ctx.fill();
          } else {
            ctx.globalAlpha = al * (0.82 + pulse * 0.12); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      });

      // Takımyıldızı adları
      if (mode === 'sky' && !morph) {
        const t = still ? 1 : clamp((now - birth - 1100) / 700);
        ctx.textAlign = 'center'; ctx.lineJoin = 'round';
        const paper = light ? '244,239,230' : '10,13,18';
        for (const g of groups) {
          const x = geo.cx + (g.cx * geo.rx + g.label.dx - cam.x) * cam.k + par.x * 4;
          const y = geo.cy + (g.cy * geo.ry + g.label.dy - cam.y) * cam.k + par.y * 4;
          const on = g === active;
          if (!g.label.ready) continue;
          if (focus && g !== focus && cam.k > 1.15) continue; // yakınken yalnız bakılan tema
          if (y < (wide ? 84 : 6) || y > h - 4 || (!g.label.fits && !(on && strong))) continue;
          const al = veil(x - 40) * t * (strong && !on ? 0.22 : 1);
          ctx.font = labelFont(on);
          ctx.strokeStyle = `rgba(${paper},${al * 0.9})`; ctx.lineWidth = 4;
          const label = themeLabelOf(g.meta);
          ctx.strokeText(label, x, y);
          ctx.fillStyle = themeColor(g.meta).color; // ad ile küme aynı renkte
          ctx.globalAlpha = al; ctx.fillText(label, x, y); ctx.globalAlpha = 1;
        }
        if (focus && cam.k > 1.35) {
          ctx.font = '500 11px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
          ctx.globalAlpha = clamp((cam.k - 1.35) / 0.3);
          const used = [];
          for (const s of focus.stars.slice(0, 9)) {
            const tw = ctx.measureText(s.repo.name).width;
            let [x, y] = s.p; x += 13; y += 4;
            if (x + tw > w - 30) x -= tw + 26;
            if (x < 6) continue;
            if (used.some((u) => Math.abs(u.y - y) < 14 && x < u.x + u.w + 8 && x + tw > u.x - 8)) continue;
            used.push({ x, y, w: tw });
            ctx.strokeStyle = `rgba(${paper},.92)`; ctx.lineWidth = 4;
            ctx.strokeText(s.repo.name, x, y); ctx.fillStyle = `rgb(${ink})`; ctx.fillText(s.repo.name, x, y);
          }
          ctx.globalAlpha = 1;
        }
      }
      if (mode !== 'sky') drawScales(now);

      // Nişangâh
      const mark = hovered || tour?.star;
      if (mark) {
        let [x, y] = mark.p, prog = 1;
        if (!hovered && tour) {
          const t = easeIO(clamp((now - tour.start) / 700));
          if (tour.from) { x = tour.from[0] + (x - tour.from[0]) * t; y = tour.from[1] + (y - tour.from[1]) * t; }
          prog = clamp((now - tour.start - 600) / 500);
          if (!tour.shown && now - tour.start > 700) { tour.shown = true; showTip(mark); }
        }
        ctx.strokeStyle = `rgb(${brass})`; ctx.lineWidth = 1.4;
        const r = 17;
        ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * easeOut(prog)); ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * (r - 4), y + Math.sin(a) * (r - 4));
          ctx.lineTo(x + Math.cos(a) * (r + 7), y + Math.sin(a) * (r + 7)); ctx.stroke();
        }
      }
      if (tipStar) moveTip();

      // Kayan yıldız
      if (!still && !force && now > nextShoot && now - birth > 4000) {
        if (nextShoot) shooter = { x: w * (0.4 + Math.random() * 0.4), y: h * (0.12 + Math.random() * 0.3), start: now };
        nextShoot = now + 6000 + Math.random() * 6000;
      }
      if (shooter) {
        const t = (now - shooter.start) / 850;
        if (t >= 1) shooter = null;
        else {
          const x = shooter.x + t * 260, y = shooter.y + t * 105;
          const grad = ctx.createLinearGradient(x, y, x - 90, y - 36);
          grad.addColorStop(0, `rgba(${brass},${Math.sin(t * Math.PI) * 0.8})`); grad.addColorStop(1, `rgba(${brass},0)`);
          ctx.strokeStyle = grad; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 90, y - 36); ctx.stroke();
        }
      }
    }

    function stepTour(now) {
      if (inside || hovered || peek || morph || camTween || now < nextTour || now - birth < 2300) return;
      const pool = (focus ? focus.stars.slice(0, 12) : stars.filter((s) => s.r > 3))
        .filter((s) => s !== tour?.star && veil(s.p[0]) > 0.9 && s.p[1] > 90 && s.p[1] < h - 130);
      if (!pool.length) return;
      const star = pool[Math.floor(Math.random() * pool.length)];
      showTip(null);
      tour = { star, from: tour ? tour.star.p.slice() : null, start: now, shown: false };
      nextTour = now + 5600;
    }

    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible || document.hidden || behindPalette()) return;
      const busy = inside || morph || camTween || now - birth < 2800 || (tour && now - tour.start < 1200);
      if (!busy && now - last < 32) return;
      last = now;
      if (rootEl.dataset.motion === 'paused' && !inside && !morph && !camTween && now - birth > 2800) return;
      par.x += (par.tx - par.x) * 0.08; par.y += (par.ty - par.y) * 0.08;
      if (!motionPaused()) stepTour(now);
      const begin = performance.now();
      draw(now);
      cost += (performance.now() - begin - cost) * 0.05;
      if (cost > 9 && sharp > 1) { sharp = 1; cost = 0; resize(); } // yavaş cihaz: akıcılık keskinlikten önce
    }

    const pick = (x, y) => {
      let best = null, bestD = 20;
      for (const s of stars) {
        if (!s.p || veil(s.p[0]) < 0.5 || (focus && s.g !== focus)) continue;
        const d = Math.hypot(s.p[0] - x, s.p[1] - y);
        if (d < bestD) { bestD = d; best = s; }
      }
      return best;
    };
    const locate = (e) => {
      const rect = stage.getBoundingClientRect();
      return [e.clientX - rect.left, e.clientY - rect.top];
    };
    const setHover = (s) => {
      if (s === hovered) return;
      hovered = s; tour = null;
      hero.classList.toggle('has-star', Boolean(s));
      showTip(s);
      if (REDUCED || motionPaused()) draw(performance.now(), true);
    };
    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const [x, y] = locate(e);
      par.tx = REDUCED ? 0 : (x / w - 0.5) * -1; par.ty = REDUCED ? 0 : (y / h - 0.5) * -1;
      const free = !e.target.closest('a, button, .hero-title, .hero-lede') && veil(x) > 0.5 && y > 0 && y < h;
      inside = free; geo.px = x; geo.py = y;
      setHover(free ? pick(x, y) : null);
      if (!free) nextTour = Math.max(nextTour, performance.now() + 900);
    });
    hero.addEventListener('pointerleave', () => {
      inside = false; par.tx = par.ty = 0; setHover(null); nextTour = performance.now() + 1200;
    });
    hero.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      const [x, y] = locate(e);
      const s = pick(x, y);
      if (!s) return;
      // Dokunmatikte ilk dokunuş kararı gösterir, ikincisi açar
      if (!FINE_POINTER && hovered !== s) { setHover(s); return; }
      window.location.href = repoHref(s.repo.slug);
    });
    $$('[data-sky-theme]').forEach((pill) => {
      const g = groups.find((x) => x.key === pill.dataset.skyTheme);
      pill.setAttribute('aria-pressed', 'false');
      pill.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') { peek = g; if (motionPaused()) draw(performance.now(), true); } });
      pill.addEventListener('pointerleave', () => { peek = null; if (motionPaused()) draw(performance.now(), true); });
      pill.addEventListener('click', () => {
        if (mode !== 'sky') setMode('sky');
        flyTo(focus === g ? null : g);
      });
    });
    $$('[data-sky-mode]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.skyMode === mode && focus) flyTo(null);
      setMode(b.dataset.skyMode);
    }));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && focus && $('#palette')?.hidden) flyTo(null); });
    document.addEventListener('archive:themechange', () => { prerender(); draw(performance.now(), true); });
    if ('IntersectionObserver' in window) new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(stage);
    window.addEventListener('resize', debounce(resize, 120), { passive: true });
    resize();
    document.fonts?.ready.then(() => { placeLabels(); prerender(); draw(performance.now(), true); });
    if (!REDUCED) requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------ */
  /* Kenar çubuğundaki küçük gök: katalog filtresini gösterir            */
  /* ------------------------------------------------------------------ */
  function initSideSky() {
    const canvas = $('#sideSky');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const counter = $('#sideSkyCount');
    let set = new Set(REPOS.map((r) => r.slug)), hot = null, raf = 0;
    SKY.stars.forEach((s) => { s.lit = 1; });
    const draw = () => {
      raf = 0;
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const px = (s) => [w / 2 + s.ux * (w / 2 - 9), h / 2 + s.uy * (h / 2 - 9)];
      ctx.strokeStyle = `rgba(${brassRgb()},.35)`; ctx.lineWidth = 1;
      [1, 0.62].forEach((f) => { ctx.beginPath(); ctx.ellipse(w / 2, h / 2, (w / 2 - 2) * f, (h / 2 - 2) * f, 0, 0, 7); ctx.stroke(); });
      let moving = false;
      for (const g of SKY.groups) {
        const { color, rgb } = themeColor(g.meta);
        const lit = g.edges.every(([a, b]) => a.lit > 0.6 && b.lit > 0.6);
        if (lit) {
          ctx.strokeStyle = `rgba(${rgb},.4)`;
          for (const [a, b] of g.edges) { ctx.beginPath(); ctx.moveTo(...px(a)); ctx.lineTo(...px(b)); ctx.stroke(); }
        }
        ctx.fillStyle = color;
        for (const s of g.stars) {
          const target = hot ? (hot === g.key ? 1 : 0.1) : set.has(s.repo.slug) ? 1 : 0.1;
          s.lit += (target - s.lit) * (REDUCED ? 1 : 0.2);
          if (Math.abs(target - s.lit) > 0.01) moving = true;
          ctx.globalAlpha = s.lit; ctx.beginPath(); ctx.arc(...px(s), s.r * 0.42 + s.lit * 0.5, 0, 7); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      if (moving) raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    document.addEventListener('archive:filter', (e) => {
      set = new Set(e.detail);
      if (counter) counter.textContent = `${set.size} / ${REPOS.length}`;
      kick();
    });
    $('#themeChips')?.addEventListener('pointerover', (e) => {
      const key = e.target.closest('.theme-chip')?.dataset.theme;
      hot = key && key !== 'all' ? key : null; kick();
    });
    $('#themeChips')?.addEventListener('pointerleave', () => { hot = null; kick(); });
    document.addEventListener('archive:themechange', kick);
    window.addEventListener('resize', debounce(kick, 150), { passive: true });
    kick();
  }

  /* ------------------------------------------------------------------ */
  /* Vitrin: Random 3 from Top 20 Most-Starred Repos                     */
  /* ------------------------------------------------------------------ */
  let artCleanups = [];

  function initShowcase() {
    const leadWrap = $('#showcaseLead');
    const stackWrap = $('#showcaseStack');
    if (!leadWrap || !stackWrap || REPOS.length < 3) return;

    const top20 = REPOS.slice()
      .sort((a, b) => (b.stars || 0) - (a.stars || 0))
      .slice(0, 20);

    const cardHtml = (r, art, lead, immediate) => {
      const cls = `feature-card ${lead ? 'feature-lead-card' : 'feature-mini-card'} reveal${immediate ? ' is-in' : ''}`;
      return `<a class="${cls}" href="${escapeHtml(repoHref(r.slug))}" style="${accentStyle(r)}">
        <div class="feature-visual">
          <canvas class="feature-art" data-art="${art}" data-theme="${escapeHtml(r.theme)}" aria-hidden="true"></canvas>
          <span class="feature-stars"><span aria-hidden="true">★</span> ${fmtNum(r.stars)}</span>
        </div>
        <div class="feature-copy">
          <p class="feature-kicker">
            <span class="feature-no">#${escapeHtml(r.idx)}</span>
            <span class="feature-theme"><i></i>${escapeHtml(repoThemeLabel(r))}</span>
          </p>
          <h3 class="feature-name">${escapeHtml(r.name)}</h3>
          <p class="feature-sub">${escapeHtml(r.subtitle)}</p>
          <div class="feature-verdict">
            <span class="fv-badge">✓ ${escapeHtml(S().yes)}</span>
            <p class="fv-text">${escapeHtml(r.verdict_use)}</p>
          </div>
          <span class="feature-cta">${escapeHtml(S().openCta)} <span class="cta-arrow" aria-hidden="true">↗</span></span>
        </div>
      </a>`;
    };

    const pickAndRender = (immediate = false) => {
      const pool = top20.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const [a, b, c] = pool;
      leadWrap.innerHTML = cardHtml(a, 'orbit', true, immediate);
      stackWrap.innerHTML = cardHtml(b, 'ribbon', false, immediate) + cardHtml(c, 'prism', false, immediate);
      if (immediate) initFeatureArts();
    };

    pickAndRender(false);

    const btn = $('#shuffleShowcase');
    if (btn) {
      btn.addEventListener('click', () => pickAndRender(true));
    }
  }

  /* ------------------------------------------------------------------ */
  /* Vitrin levhaları: reponun kendi takımyıldızı, gerçek veriden        */
  /* ------------------------------------------------------------------ */
  function initFeatureArts() {
    artCleanups.forEach((fn) => fn());
    artCleanups = [];
    $$('.feature-art').forEach((canvas) => {
      const card = canvas.closest('.feature-card') || canvas.parentElement;
      const slug = canvas.dataset.slug || card.getAttribute('href')?.match(/repos\/([^/?]+)/)?.[1];
      const star = SKY.stars.find((s) => s.repo.slug === decodeURIComponent(slug || ''));
      if (!star) return;
      const g = star.g;
      const ctx = canvas.getContext('2d');
      let w = 0, h = 0, raf = 0, visible = false, hot = false, glow = 0, start = 0, last = 0;
      const rot = (hashStr(slug) % 628) / 100;
      const pts = g.stars.slice(0, 46).map((s) => {
        const x = (s.ux - g.cx) / g.rx, y = (s.uy - g.cy) / g.ry;
        return { s, x: x * Math.cos(rot) - y * Math.sin(rot), y: x * Math.sin(rot) + y * Math.cos(rot) };
      });
      if (!pts.some((p) => p.s === star)) pts.push({ s: star, x: 0.2, y: 0.1 });
      const at = new Map(pts.map((p) => [p.s, p]));
      const draw = (now) => {
        raf = 0;
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (Math.abs(rect.width - w) > 1 || Math.abs(rect.height - h) > 1) {
          w = canvas.clientWidth; h = canvas.clientHeight;
          canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
        }
        if (!start) start = now;
        const t = REDUCED ? 1 : clamp((now - start) / 1300);
        glow += ((hot ? 1 : 0) - glow) * 0.12;
        const spin = REDUCED ? 0 : now * 0.00003;
        const { rgb, color } = themeColor(g.meta);
        const ink = inkRgb(), brass = brassRgb();
        const cx = w / 2, cy = h / 2, R = Math.max(w, h) * 0.6, sx = w * 0.42, sy = h * 0.4;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
        const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
        bg.addColorStop(0, `rgba(${rgb},${0.16 + glow * 0.16})`); bg.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(spin + rot);
        ctx.lineWidth = 1;
        for (let i = 1; i < 5; i++) { ctx.strokeStyle = `rgba(${i === 3 ? brass : ink},${i === 3 ? 0.45 : 0.1})`; ctx.beginPath(); ctx.arc(0, 0, (R * i) / 4, 0, 7); ctx.stroke(); }
        for (let d = 0; d < 360; d += 5) {
          const a = (d * Math.PI) / 180, big = d % 15 === 0;
          ctx.strokeStyle = `rgba(${brass},${big ? 0.6 : 0.28})`;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * R * 0.75, Math.sin(a) * R * 0.75); ctx.lineTo(Math.cos(a) * R * (big ? 0.8 : 0.775), Math.sin(a) * R * (big ? 0.8 : 0.775)); ctx.stroke();
        }
        ctx.strokeStyle = `rgba(${ink},.07)`;
        for (let d = 0; d < 180; d += 30) { const a = (d * Math.PI) / 180; ctx.beginPath(); ctx.moveTo(Math.cos(a) * R, Math.sin(a) * R); ctx.lineTo(-Math.cos(a) * R, -Math.sin(a) * R); ctx.stroke(); }
        ctx.restore();
        const pos = (p) => [cx + p.x * sx, cy + p.y * sy];
        ctx.strokeStyle = `rgba(${rgb},${0.55 + glow * 0.4})`; ctx.lineWidth = 1.2 + glow * 0.5;
        for (const [a, b] of g.edges) {
          if (!at.has(a) || !at.has(b)) continue;
          const [x1, y1] = pos(at.get(a)), [x2, y2] = pos(at.get(b)), e = easeOut(t);
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + (x2 - x1) * e, y1 + (y2 - y1) * e); ctx.stroke();
        }
        ctx.fillStyle = color;
        for (const p of pts) {
          const [x, y] = pos(p), me = p.s === star;
          const pulse = REDUCED ? 0 : Math.sin(now * 0.001 * p.s.speed + p.s.phase);
          ctx.globalAlpha = me ? 1 : 0.55 + glow * 0.35 + pulse * 0.1;
          if (me || p.s.r > 3.55) { starPath(ctx, x, y, (me ? 20 + glow * 6 : p.s.r * 2) * easeOut(t) * (1 + pulse * 0.05), me ? spin * 6 : 0); ctx.fill(); }
          else { ctx.beginPath(); ctx.arc(x, y, p.s.r * 0.9, 0, 7); ctx.fill(); }
          if (me) {
            ctx.strokeStyle = `rgb(${brass})`; ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.arc(x, y, 30 + glow * 5, -1.57, -1.57 + 6.283 * easeOut(t)); ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      };
      const loop = (now) => {
        if (!visible) { raf = 0; return; }
        raf = requestAnimationFrame(loop);
        if (behindPalette()) return;
        if (now - last < (hot || now - start < 1400 ? 16 : 40)) return;
        if (rootEl.dataset.motion === 'paused' && !hot && now - start > 1400) return;
        last = now; const keep = raf; draw(now); raf = keep;
      };
      const io = new IntersectionObserver((en) => {
        visible = en[0].isIntersecting;
        if (visible && REDUCED) draw(performance.now());
        else if (visible && !raf) raf = requestAnimationFrame(loop);
      });
      io.observe(canvas);
      const on = () => { hot = true; }, off = () => { hot = false; };
      const repaint = () => draw(performance.now());
      card.addEventListener('pointerenter', on); card.addEventListener('pointerleave', off);
      card.addEventListener('focus', on); card.addEventListener('blur', off);
      document.addEventListener('archive:themechange', repaint);
      artCleanups.push(() => { visible = false; io.disconnect(); cancelAnimationFrame(raf); document.removeEventListener('archive:themechange', repaint); });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Ajan sahneleri: görünürken sırayla ve sürekli oynar                 */
  /* ------------------------------------------------------------------ */
  function initScene() {
    const scene = $('#mcpScene');
    if (!scene) return;
    const panes = $$('.scene-pane', scene);
    const tabs = $$('[data-scene]', scene);
    const pauseBtn = $('#scenePause');
    const HOLD = 9000;
    const labels = isEn() ? ['Pause', 'Play'] : ['Duraklat', 'Oynat'];
    let current = 0, elapsed = 0, last = 0, raf = 0, visible = false, reading = false, paused = false;

    const show = (i) => {
      panes[current].classList.remove('is-on', 'is-playing');
      current = (i + panes.length) % panes.length;
      elapsed = 0;
      const pane = panes[current];
      void pane.offsetWidth; // giriş animasyonunu baştan başlat
      pane.classList.add('is-on');
      if (!REDUCED) pane.classList.add('is-playing');
      tabs.forEach((tab, k) => {
        tab.setAttribute('aria-pressed', String(k === current));
        tab.style.setProperty('--p', 0);
      });
    };
    const stopped = () => paused || behindPalette() || rootEl.dataset.motion === 'paused';
    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      // İmleç üzerindeyken ya da odak içerideyken sıradaki soruya geçme
      if (!stopped() && !reading && !document.hidden) elapsed += Math.min(100, now - last);
      last = now;
      if (elapsed >= HOLD) show(current + 1);
      tabs[current].style.setProperty('--p', (elapsed / HOLD).toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    tabs.forEach((tab, i) => tab.addEventListener('click', () => show(i)));
    if (REDUCED || !('IntersectionObserver' in window)) return;

    pauseBtn.hidden = false;
    pauseBtn.addEventListener('click', () => {
      paused = !paused;
      scene.classList.toggle('is-paused', paused);
      pauseBtn.textContent = labels[Number(paused)];
    });
    const body = $('.scene-panes', scene);
    body.addEventListener('pointerenter', (e) => { reading = e.pointerType !== 'touch'; });
    body.addEventListener('pointerleave', () => { reading = false; });
    body.addEventListener('focusin', () => { reading = true; });
    body.addEventListener('focusout', () => { reading = false; });
    // Görünür olunca başlar; ekrandan çıkıp dönünce aynı soruyu baştan oynatır
    scene.classList.add('is-armed');
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting === visible) return;
      visible = en.isIntersecting;
      scene.classList.toggle('is-armed', !visible);
      if (visible) { show(current); last = performance.now(); if (!raf) raf = requestAnimationFrame(tick); }
    }, { threshold: 0.3 }).observe(scene);
  }

  /* MCP sayfası: araçlara giden sinyal hatları + tek konsol */
  function initMcpPage() {
    const wires = $('#mcpWires');
    if (wires) {
      const box = wires.parentElement;
      const paint = () => {
        const b = box.getBoundingClientRect(), hub = $('.mcp-hub', box).getBoundingClientRect();
        const x0 = hub.right - b.left, y0 = hub.top + hub.height / 2 - b.top;
        wires.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
        wires.innerHTML = $$('.mcp-tool-row', box).map((row, i) => {
          const r = row.getBoundingClientRect(), x1 = r.left - b.left - 8, y1 = r.top + 22 - b.top, m = (x0 + x1) / 2;
          const d = `M${x0} ${y0}C${m} ${y0} ${m} ${y1} ${x1} ${y1}`;
          return `<path class="wire" d="${d}"/><path class="pulse" pathLength="100" style="--i:${i}" d="${d}"/><circle cx="${x1}" cy="${y1}" r="3.5" style="--i:${i}"/>`;
        }).join('');
      };
      if ('ResizeObserver' in window) new ResizeObserver(paint).observe(box); // ilk çizimi de o yapar
      else paint();
    }

    const grid = $('#mcpClients');
    if (!grid) return;
    const cards = $$('.mcp-client-card', grid);
    const bar = document.createElement('div');
    bar.className = 'client-tabs';
    bar.setAttribute('role', 'tablist');
    bar.setAttribute('aria-label', grid.dataset.label || 'MCP');
    const tabs = cards.map((card, i) => {
      const tab = document.createElement('button');
      tab.type = 'button'; tab.id = `client-tab-${i}`; tab.setAttribute('role', 'tab');
      tab.textContent = $('h3', card).textContent;
      card.id = `client-panel-${i}`;
      card.classList.remove('reveal');
      card.setAttribute('role', 'tabpanel'); card.setAttribute('aria-labelledby', tab.id); tab.setAttribute('aria-controls', card.id);
      bar.append(tab);
      return tab;
    });
    const mark = document.createElement('i');
    mark.className = 'tab-mark'; mark.setAttribute('aria-hidden', 'true'); bar.append(mark);
    const slide = () => {
      const on = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
      if (on) { mark.style.transform = `translate(${on.offsetLeft}px, ${on.offsetTop}px)`; mark.style.width = `${on.offsetWidth}px`; mark.style.height = `${on.offsetHeight}px`; }
    };
    const select = (i, focus) => {
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; cards[j].hidden = i !== j; });
      requestAnimationFrame(slide);
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (step) { e.preventDefault(); select((i + step + tabs.length) % tabs.length, true); }
      });
    });
    grid.classList.add('is-console');
    grid.prepend(bar);
    select(0);
    window.addEventListener('resize', debounce(slide, 120), { passive: true });
    document.fonts?.ready.then(slide);
  }

  /* Sayfalar arası: tıklanan reponun adı detay başlığına taşınır */
  function initPageMorph() {
    const NAMES = '.rc-name, .feature-name, .mini-name';
    const tag = (link) => {
      $$(NAMES).forEach((n) => { n.style.viewTransitionName = ''; });
      const n = link && $(NAMES, link);
      if (n) n.style.viewTransitionName = 'repo-title';
      return n;
    };
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href*="/repos/"]');
      if (!link || !$(NAMES, link)) return;
      const title = $('.detail-title');
      if (title) title.style.viewTransitionName = 'none';
      tag(link);
    });
    window.addEventListener('pagereveal', async (e) => {
      if (PAGE === 'detail') { const t = $('.detail-title'); if (t) t.style.viewTransitionName = ''; }
      if (PAGE !== 'home') { tag(null); return; }
      const from = e.viewTransition && window.navigation?.activation?.from?.url;
      const slug = from && new URL(from).pathname.match(/\/repos\/([^/]+)\//)?.[1];
      const link = slug && $$('#repoGrid a').find((a) => a.pathname.includes(`/repos/${slug}/`));
      const r = link?.getBoundingClientRect();
      tag(r && r.bottom > 0 && r.top < innerHeight ? link : null);
      if (e.viewTransition) { try { await e.viewTransition.finished; } catch (err) { /* geçiş atlandı */ } }
      tag(null);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Catalog Filtering, Sorting, Grid/List Rendering                     */
  /* ------------------------------------------------------------------ */
  function initCatalog() {
    const grid = $('#repoGrid');
    const chipsWrap = $('#themeChips');
    const searchInput = $('#catalogSearch');
    const sortSelect = $('#sortSelect');
    const countEl = $('#resultCount');
    const emptyEl = $('#emptyState');
    const clearBtn = $('#clearFilters');
    const filterNote = $('#activeFilterNote');
    const viewBtns = $$('.view-toggle button');
    if (!grid || !chipsWrap) return;

    const state = { theme: 'all', q: '', sort: 'stars-desc', view: 'grid' };
    const maxCount = Math.max(1, ...THEMES.map((t) => t.count || 0));

    // Render left theme chips
    const allChip = `<button type="button" class="theme-chip is-active" data-theme="all" style="--ad:#e8b668;--al:#a66217">
      <span class="tc-dot"></span><span class="tc-name">${escapeHtml(S().allArchive)}</span><span class="tc-count">${REPOS.length}</span>
    </button>`;
    const themeChipsHtml = THEMES.map((t) => {
      const pct = Math.max(8, Math.round(((t.count || 0) / maxCount) * 100));
      return `<button type="button" class="theme-chip" data-theme="${escapeHtml(t.key)}" style="--ad:${t.colorDark};--al:${t.colorLight}">
        <span class="tc-dot"></span>
        <span class="tc-name">${escapeHtml(themeLabelOf(t))}</span>
        <span class="tc-count">${t.count}</span>
        <span class="tc-bar"><i style="width:${pct}%"></i></span>
      </button>`;
    }).join('');
    chipsWrap.innerHTML = allChip + themeChipsHtml;

    function readState() {
      const params = new URLSearchParams(location.search);
      state.q = searchInput.value = params.get('q') || '';
      const theme = params.get('theme');
      state.theme = THEMES.some(t => t.key === theme) ? theme : 'all';
      state.view = params.get('view') === 'list' ? 'list' : 'grid';
      const sort = params.get('sort');
      state.sort = sortSelect.value = [...sortSelect.options].some(o => o.value === sort) ? sort : 'stars-desc';
    }

    function writeState() {
      const url = new URL(location.href);
      const defaults = {q:'', theme:'all', sort:'stars-desc', view:'grid'};
      for (const key of Object.keys(defaults)) {
        if (state[key] === defaults[key]) url.searchParams.delete(key);
        else url.searchParams.set(key, state[key]);
      }
      if (url.href !== location.href) history.replaceState(history.state, '', url);
      for (const link of $$('a[href*="#katalog"], a[href*="/repos/"]')) {
        if (link.origin === location.origin && !grid.contains(link)) link.search = catalogSuffix();
      }
      for (const chip of $$('.theme-chip', chipsWrap)) {
        const active = chip.dataset.theme === state.theme;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      }
      for (const button of viewBtns) {
        const active = button.dataset.view === state.view;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      }
    }

    // Kartlar HTML'de hazır gelir; süzme ve sıralama aynı düğümleri dizer.
    const cards = new Map($$('.repo-card', grid).map((c) => [decodeURIComponent(c.pathname.split('/').at(-2)), c]));
    const carry = (e) => { const link = e.target.closest('.repo-card'); if (link) link.search = catalogSuffix(); };
    grid.addEventListener('pointerdown', carry);
    grid.addEventListener('focusin', carry);

    // Yalnız ekrandaki kartlar eski yerlerinden yenisine süzülür; tıklamayı bekletmez.
    const flow = (change) => {
      if (REDUCED || !grid.animate) { change(); return; }
      const seen = () => $$('.repo-card', grid).slice(0, 90).map((c) => [c, c.getBoundingClientRect()])
        .filter(([, r]) => r.bottom > -200 && r.top < innerHeight + 200);
      const before = new Map(seen().map(([c, r]) => [c.pathname, r]));
      change();
      seen().forEach(([card, r], i) => {
        const old = before.get(card.pathname);
        const timing = { duration: 420, easing: 'cubic-bezier(.22,.8,.24,1)', delay: Math.min(i * 14, 120), fill: 'backwards' };
        if (old) card.animate([{ transform: `translate(${old.left - r.left}px, ${old.top - r.top}px)` }, { transform: 'none' }], timing);
        else card.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], timing);
      });
    };

    const render = () => {
      writeState();
      const q = state.q.trim();
      const list = searchRepos(q).filter(r => state.theme === 'all' || r.theme === state.theme);
      if (state.sort === 'stars-desc') list.sort((a, b) => (b.stars || 0) - (a.stars || 0));
      else if (state.sort === 'stars-asc') list.sort((a, b) => (a.stars || 0) - (b.stars || 0));
      else if (state.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, LANG));
      else list.sort((a, b) => Number(a.idx) - Number(b.idx));

      if (q && state.sort === 'stars-desc') {
        const terms = fold(q).split(/\s+/);
        const direct = r => terms.includes(fold(r.name)) || terms.includes(fold(r.slug));
        list.sort((a,b) => Number(direct(b)) - Number(direct(a)));
      }
      if (countEl) countEl.textContent = `${list.length} ${S().reviews}`;
      if (filterNote) {
        if (state.theme !== 'all' || q) {
          const parts = [];
          if (state.theme !== 'all') parts.push(themeLabelOf(THEME_BY_KEY[state.theme] || { label: state.theme }));
          if (q) parts.push(`“${state.q.trim()}”`);
          filterNote.textContent = `${S().filterPrefix} ${parts.join(' · ')}`;
          filterNote.hidden = false;
        } else {
          filterNote.hidden = true;
        }
      }

      document.dispatchEvent(new CustomEvent('archive:filter', { detail: list.map((r) => r.slug) }));
      grid.classList.toggle('is-list', state.view === 'list');
      if (!list.length) {
        grid.replaceChildren();
        if (emptyEl) emptyEl.hidden = false;
        return;
      }
      if (emptyEl) emptyEl.hidden = true;

      grid.replaceChildren(...list.map((r) => cards.get(r.slug)).filter(Boolean));
    };

    chipsWrap.addEventListener('click', e => {
      const btn = e.target.closest('.theme-chip');
      if (btn) { state.theme = btn.dataset.theme; flow(render); }
    });
    searchInput.addEventListener('focus', () => setTimeout(searchIndex, 0), { once: true });
    searchInput.addEventListener('input', () => { state.q = searchInput.value; render(); });
    sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; flow(render); });
    viewBtns.forEach(b => b.addEventListener('click', () => { state.view = b.dataset.view; flow(render); }));
    clearBtn?.addEventListener('click', () => {
      state.theme = 'all';
      state.q = searchInput.value = '';
      render();
    });
    window.addEventListener('popstate', () => { readState(); render(); });
    readState();
    // Varsayılan görünüm zaten sayfada: baştan çizme.
    if (state.theme === 'all' && !state.q && state.sort === 'stars-desc' && state.view === 'grid') writeState();
    else render();
  }

  /* Command Palette (Cmd+K / /) + Random Repo (R)                       */
  /* ------------------------------------------------------------------ */
  /* ------------------------------------------------------------------ */
  /* Aramanın gökyüzü: takımyıldızları panelin iki yanında, eşleşen yanar */
  /* ------------------------------------------------------------------ */
  function createPaletteSky(canvas) {
    const idle = { open() {}, close() {}, filter() {}, mark() {} };
    if (!canvas || !SKY.stars.length) return idle;
    const ctx = canvas.getContext('2d');
    const nodes = [];
    const bySlug = new Map();
    const cells = SKY.groups.map((g) => {
      const cell = { g, hits: g.stars.length, lit: 0.5 };
      cell.nodes = g.stars.map((s) => {
        const n = { s, cell, lit: 0, to: 0.5, x: 0, y: 0 };
        nodes.push(n); bySlug.set(s.repo.slug, n);
        return n;
      });
      return cell;
    });
    let w = 0, h = 0, raf = 0, open = false, searching = false, target = null, ring = null;

    const layout = () => {
      w = window.innerWidth; h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gutter = (w - 640) / 2;
      const cols = gutter > 330 ? 2 : 1;
      const rows = Math.ceil(cells.length / 2 / cols);
      const cw = (gutter - 36) / cols, ch = (h - 60) / rows;
      cells.forEach((c, i) => {
        const side = i % 2, k = Math.floor(i / 2), col = k % cols, row = Math.floor(k / cols);
        c.r = Math.min(cw * 0.42, ch * 0.34) * (0.62 + 0.38 * Math.sqrt(c.g.stars.length / cells[0].g.stars.length));
        const inset = 14 + (col + 0.5) * cw;
        c.x = side ? w - inset : inset;
        c.y = 30 + (row + 0.5) * ch + (col ? ch * 0.12 : -ch * 0.06);
        for (const n of c.nodes) {
          n.x = c.x + ((n.s.ux - c.g.cx) / c.g.rx) * c.r;
          n.y = c.y + ((n.s.uy - c.g.cy) / c.g.ry) * c.r;
        }
      });
    };
    const node = (s) => bySlug.get(s.repo.slug);
    const draw = () => {
      raf = 0;
      if (!open) return;
      const ease = motionPaused() ? 1 : 0.2;
      let moving = false;
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = 'center';
      for (const c of cells) {
        const { colorDark: color, rgbDark: rgb } = c.g.meta;
        for (const n of c.nodes) {
          n.lit += (n.to - n.lit) * ease;
          if (Math.abs(n.to - n.lit) > 0.01) moving = true;
        }
        const on = c.hits ? (searching ? 1 : 0.6) : 0.22;
        c.lit += (on - c.lit) * ease;
        ctx.lineWidth = 1;
        for (const [a, b] of c.g.edges) {
          const p = node(a), q = node(b);
          ctx.strokeStyle = `rgba(${rgb},${(Math.min(p.lit, q.lit) * 0.6).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
        ctx.fillStyle = color;
        for (const n of c.nodes) {
          const r = n.s.r * (0.55 + n.lit * 0.5);
          ctx.globalAlpha = n.lit;
          if (n.s.r > 3.55) starPath(ctx, n.x, n.y, r * 1.9);
          else { ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 7); }
          ctx.fill();
        }
        ctx.globalAlpha = c.lit;
        ctx.fillStyle = '#f2ead8';
        ctx.font = 'italic 460 14px Fraunces, serif';
        const text = themeLabelOf(c.g.meta) + (searching && c.hits ? ` · ${c.hits}` : '');
        const half = ctx.measureText(text).width / 2 + 8;
        ctx.fillText(text, clamp(c.x, half, w - half), c.y + c.r * 1.08 + 20);
        ctx.globalAlpha = 1;
      }
      if (target) {
        if (!ring) ring = { x: target.x, y: target.y };
        const k = motionPaused() ? 1 : 0.24;
        ring.x += (target.x - ring.x) * k; ring.y += (target.y - ring.y) * k;
        if (Math.hypot(target.x - ring.x, target.y - ring.y) > 0.4) moving = true;
        ctx.strokeStyle = '#f4ca82'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(ring.x, ring.y, 13, 0, 7); ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const x = Math.cos((i * Math.PI) / 2), y = Math.sin((i * Math.PI) / 2);
          ctx.beginPath(); ctx.moveTo(ring.x + x * 10, ring.y + y * 10); ctx.lineTo(ring.x + x * 19, ring.y + y * 19); ctx.stroke();
        }
      }
      if (moving) raf = requestAnimationFrame(draw); // durulunca çizim de durur
    };
    const kick = () => { if (open && !raf) raf = requestAnimationFrame(draw); };
    window.addEventListener('resize', debounce(() => { if (open) { layout(); ring = null; kick(); } }, 100), { passive: true });
    return {
      open() {
        open = window.innerWidth >= 1100; // dar ekranda panelin yanında yer yok
        canvas.hidden = !open;
        if (!open) return;
        ring = null;
        for (const n of nodes) n.lit = 0;
        layout(); kick();
      },
      close() { open = false; cancelAnimationFrame(raf); raf = 0; },
      filter(list, active) {
        searching = active;
        const set = active ? new Set(list.map((r) => r.slug)) : null;
        for (const c of cells) c.hits = 0;
        for (const n of nodes) {
          const hit = !set || set.has(n.s.repo.slug);
          n.to = set ? (hit ? 1 : 0.07) : 0.5;
          if (hit) n.cell.hits++;
        }
        kick();
      },
      mark(repo) { target = repo ? bySlug.get(repo.slug) || null : null; if (!target) ring = null; kick(); },
    };
  }

  function openRandomRepo() {
    if (!REPOS.length) return;
    const pick = REPOS[Math.floor(Math.random() * REPOS.length)];
    window.location.href = repoHref(pick.slug);
  }

  function initPalette() {
    const root = $('#palette');
    const input = $('#paletteInput');
    const listEl = $('#paletteList');
    const randomBtn = $('#randomRepo');
    if (randomBtn) randomBtn.addEventListener('click', openRandomRepo);
    if (!root || !input || !listEl) return;

    let selected = 0;
    let results = [];
    const panel = $('.palette-panel', root);
    let sky = { open() {}, close() {}, filter() {}, mark() {} };
    let skyReady = false;
    // Pirinç vurgu listenin ::before katmanıdır; satırlarla birlikte kayar.
    const placeMark = (glide) => {
      const item = $$('.pal-item', listEl)[selected];
      listEl.classList.toggle('is-gliding', Boolean(glide));
      listEl.style.setProperty('--mark-y', `${item ? item.offsetTop : 0}px`);
      listEl.style.setProperty('--mark-h', `${item ? item.offsetHeight : 0}px`);
      sky.mark(results[selected]);
    };
    const renderList = () => {
      const q = input.value.trim();
      results = q ? searchRepos(q) : REPOS.slice().sort((a,b) => b.stars - a.stars).slice(0,14);
      selected = 0;
      sky.filter(results, Boolean(q));
      listEl.scrollTop = 0;

      if (!results.length) {
        listEl.innerHTML = `<div class="pal-empty">${escapeHtml(S().noMatch)}</div>`;
        placeMark(false);
        return;
      }
      listEl.innerHTML = results
        .map(
          (r, i) => `<a class="pal-item${i === 0 ? ' is-selected' : ''}" href="${escapeHtml(repoHref(r.slug))}" style="${accentStyle(r)}">
            <span class="pal-dot"></span>
            <div>
              <span class="pal-title">${escapeHtml(r.name)}</span>
              <span class="pal-sub">${escapeHtml(r.subtitle)}</span>
            </div>
            <span class="pal-meta">★ ${fmtNum(r.stars)}</span>
          </a>`
        )
        .join('');
      placeMark(false);
    };

    let shown = 0;
    const syncSelection = (scroll = true) => {
      // Baştan sona atlarken süzülme uzun sürer, anında geç
      placeMark(Math.abs(selected - shown) === 1);
      shown = selected;
      const items = $$('.pal-item', listEl);
      items.forEach((el, i) => {
        el.classList.toggle('is-selected', i === selected);
        if (scroll && i === selected) el.scrollIntoView({ block: 'nearest' });
      });
    };

    let opener;
    const background = [];
    const open = event => {
      opener = event?.currentTarget || document.activeElement;
      root.hidden = false;
      rootEl.classList.add('has-palette');
      for (let node = root; node.parentElement && node !== document.body; node = node.parentElement) {
        for (const sibling of node.parentElement.children) {
          if (sibling !== node && !sibling.inert) {
            sibling.inert = true;
            background.push(sibling);
          }
        }
      }
      input.value = '';
      shown = 0;
      if (!skyReady) { skyReady = true; sky = createPaletteSky($('#paletteSky')); }
      sky.open();
      renderList();
      input.focus();
      setTimeout(searchIndex, 320); // açılış animasyonundan sonra
      // Mercek: panel arama düğmesinden açılır. Yazmak için bitmesi beklenmez.
      if (!REDUCED && panel.animate) {
        const box = panel.getBoundingClientRect();
        const btn = [event?.currentTarget, $('.search-trigger')].map((b) => b?.getBoundingClientRect?.())
          .find((r) => r && r.width && r.bottom > 0 && r.top < innerHeight);
        const x = btn ? btn.left + btn.width / 2 - box.left : box.width / 2;
        const y = btn ? btn.top + btn.height / 2 - box.top : 0;
        const end = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y)) + 90;
        const start = Math.max(0, Math.hypot(Math.max(-x, 0, x - box.width), Math.max(-y, 0, y - box.height)) - 8);
        panel.animate(
          { clipPath: [`circle(${start}px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
          { duration: 280, easing: 'cubic-bezier(.22,.8,.24,1)' }
        );
      }
    };
    const close = () => {
      root.hidden = true;
      rootEl.classList.remove('has-palette');
      sky.close();
      for (const sibling of background.splice(0)) sibling.inert = false;
      opener?.focus({preventScroll:true});
    };
    listEl.addEventListener('focusin', e => {
      const item = e.target.closest('.pal-item');
      if (item) {
        selected = [...listEl.children].indexOf(item);
        syncSelection();
      }
    });

    listEl.addEventListener('pointermove', (e) => {
      const i = e.pointerType === 'touch' ? -1 : $$('.pal-item', listEl).indexOf(e.target.closest('.pal-item'));
      if (i >= 0 && i !== selected) { selected = i; syncSelection(false); }
    });

    $$('[data-open-palette]').forEach((b) => b.addEventListener('click', open));
    $$('[data-close-palette]').forEach((b) => b.addEventListener('click', close));
    input.addEventListener('input', renderList);

    document.addEventListener('keydown', (e) => {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (root.hidden) open();
        else close();
        return;
      }
      if (!root.hidden) {
        if (e.key === 'Escape') {
          e.preventDefault();
          close();
        } else if (e.key === 'Tab') {
          const first = listEl.querySelector('.pal-item');
          const last = first && listEl.lastElementChild;
          if (!first || (e.shiftKey && document.activeElement === input) ||
              (!e.shiftKey && document.activeElement === last)) {
            e.preventDefault();
            (e.shiftKey && last ? last : input).focus();
          }
        } else if (results.length && ['ArrowDown','ArrowUp'].includes(e.key)) {
          e.preventDefault();
          selected = (selected + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
          syncSelection();
          if (document.activeElement !== input) listEl.children[selected].focus();
        } else if (e.key === 'Enter' && e.target === input && results[selected] && !e.isComposing) {
          e.preventDefault();
          listEl.children[selected].click();
        }
        return;
      }
      if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.key === '/') {
          e.preventDefault();
          open();
        } else if (e.key.toLowerCase() === 'r') {
          e.preventDefault();
          openRandomRepo();
        }
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Copy buttons (MCP endpoint, agent prompts, snippets, test prompts)  */
  /* ------------------------------------------------------------------ */
  function initCopyButtons() {
    const writeClipboard = async (text) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (e) { /* fall through to execCommand */ }
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (e) {
        return false;
      }
    };

    $$('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const sel = btn.dataset.copyTarget;
        const target = sel ? $(sel) : null;
        if (!target) return;
        const ok = await writeClipboard(target.textContent.trim());
        const label = btn.querySelector('[data-copy-label]') || btn;
        const orig = label.dataset.origLabel || label.textContent;
        label.dataset.origLabel = orig;
        label.textContent = ok ? S().copied : S().copyErr;
        btn.classList.remove('is-copied');
        if (ok) { void btn.offsetWidth; btn.classList.add('is-copied'); }
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
          label.textContent = orig;
          btn.classList.remove('is-copied');
        }, 1800);
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Detail Page: TOC Spy & Copy Link                                    */
  /* ------------------------------------------------------------------ */
  function initDetail() {
    const copyBtn = $('[data-copy-link]');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const span = copyBtn.querySelector('span');
        const orig = span ? span.textContent : '';
        try {
          await navigator.clipboard.writeText(window.location.href);
          if (span) span.textContent = S().copied;
        } catch (e) {
          if (span) span.textContent = S().copyErr;
        }
        setTimeout(() => {
          if (span) span.textContent = orig;
        }, 1600);
      });
    }

    const verdict = $('#karar');
    const follow = $('#tocVerdict');
    if (verdict && follow && 'IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => {
        follow.classList.toggle('is-on', !en.isIntersecting && en.boundingClientRect.top < 0);
      }).observe(verdict);
    }

    const links = $$('[data-toc]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const sections = links.map((l) => document.getElementById(l.dataset.toc)).filter(Boolean);
    const setAct = (id) => links.forEach((l) => l.classList.toggle('is-active', l.dataset.toc === id));
    if (sections[0]) setAct(sections[0].id);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.find((e) => e.isIntersecting);
        if (vis) setAct(vis.target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
  }

  /* ------------------------------------------------------------------ */
  /* Custom Brass Cursor (rAF pauses when idle)                          */
  /* ------------------------------------------------------------------ */
  function initCursor() {
    if (!FINE_POINTER || REDUCED) return;
    const el = $('#cursor');
    if (!el) return;
    const ring = $('.cursor-ring', el);
    const dot = $('.cursor-dot', el);
    if (!ring || !dot) return;

    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const loop = () => {
      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      dot.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      if (Math.hypot(tx - rx, ty - ry) > 0.35) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };

    document.addEventListener(
      'mousemove',
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
        el.classList.add('is-visible');
        if (!raf) raf = requestAnimationFrame(loop);
      },
      { passive: true }
    );
    document.addEventListener('mouseleave', () => el.classList.remove('is-visible'));
    document.addEventListener('mouseover', (e) => {
      const hit = e.target.closest('a, button, select, input, summary');
      el.classList.toggle('is-hover', Boolean(hit));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */
  initLang();
  initTheme();
  initScrollChrome();
  initBackToTop();
  initShowcase();
  initReveal();
  initCounters();
  initHeroScatter();
  initAurora();
  initMotionToggle();
  initStarMap();
  initSideSky();
  initFeatureArts();
  initCatalog();
  initPalette();
  initCopyButtons();
  initDetail();
  initScene();
  initMcpPage();
  initPageMorph();
  initCursor();
})();
