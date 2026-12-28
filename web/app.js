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
  const searchIndex = REPOS.map(r => ({
    r, name: fold(r.name), slug: fold(r.slug),
    text: fold([r.name, r.slug, r.url?.split('/')[3], r.title, r.subtitle,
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
    return searchIndex.filter(({text}) => terms.every(term => text.includes(term)))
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

  let isScrolling = false;
  let scrollTimer = null;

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
        rootEl.dataset.theme = isLight() ? 'dark' : 'light';
        try {
          localStorage.setItem('go-theme', rootEl.dataset.theme);
        } catch (e) { /* ignore */ }
        sync();
        document.dispatchEvent(new CustomEvent('archive:themechange'));
      })
    );
  }

  /* ------------------------------------------------------------------ */
  /* Intro Sequence (sessionStorage go-intro-seen, ?intro=1 to replay)   */
  /* ------------------------------------------------------------------ */
  function initIntro() {
    const el = $('#intro');
    if (!el) return;
    const params = new URLSearchParams(window.location.search);
    const force = params.get('intro') === '1';
    let seen = false;
    try {
      seen = sessionStorage.getItem('go-intro-seen') === '1';
    } catch (e) { /* ignore */ }
    if ((seen && !force) || REDUCED) {
      el.remove();
      return;
    }
    try {
      sessionStorage.setItem('go-intro-seen', '1');
    } catch (e) { /* ignore */ }

    const bar = $('#introBar');
    const countEl = $('#introCount');
    const total = REPOS.length || 156;
    const start = performance.now();
    const dur = 580;

    const tick = (now) => {
      const p = clamp((now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      if (bar) bar.style.width = `${(eased * 100).toFixed(1)}%`;
      if (countEl) countEl.textContent = String(Math.round(eased * total)).padStart(3, '0');
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          el.classList.add('is-hidden');
          setTimeout(() => el.remove(), 560);
        }, 120);
      }
    };
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------ */
  /* Scroll Chrome, Back-to-top, Reveal, Counters                        */
  /* ------------------------------------------------------------------ */
  function initScrollChrome() {
    const head = $('#siteHead');
    const progress = $('#readProgress');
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
      isScrolling = true;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        isScrolling = false;
      }, 120);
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
      if (now - last < 33) return; // 30fps cap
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
  /* Interactive Celestial Graticule Star Map (156 repos / 14 themes)    */
  /* DPR <= 1.5, 30fps cap, runs during scroll, constellation hover      */
  /* ------------------------------------------------------------------ */
  function initStarMap() {
    const canvas = $('#starMap');
    const stage = $('#obsStage');
    const tip = $('#starTip');
    const coordsEl = $('#obsCoords');
    if (!canvas || !stage || !REPOS.length) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let stars = [];
    let hovered = null;
    let activeSkyTheme = '';
    let pointer = { x: -999, y: -999, inside: false };
    let visible = true;
    let shooter = null;
    let nextShootAt = performance.now() + 2600;

    // Assign theme cluster centers around a golden-angle celestial disk
    const themeKeys = DATA.themeOrder || THEMES.map((t) => t.key);
    const themeCenters = {};
    themeKeys.forEach((k, i) => {
      const ang = (i / Math.max(1, themeKeys.length)) * Math.PI * 2 - Math.PI * 0.5;
      const ring = i % 2 === 0 ? 0.34 : 0.21;
      themeCenters[k] = {
        cx: 0.5 + Math.cos(ang) * ring * 1.15,
        cy: 0.5 + Math.sin(ang) * ring * 0.92,
      };
    });

    const layoutStars = () => {
      stars = REPOS.map((r) => {
        const rng = mulberry32(hashStr(r.slug));
        const tc = themeCenters[r.theme] || { cx: 0.5, cy: 0.5 };
        const count = THEME_BY_KEY[r.theme]?.count || 10;
        const a = rng() * Math.PI * 2;
        const spread = 0.115 + Math.min(0.085, count * 0.0022);
        const rad = Math.pow(rng(), 0.62) * spread;
        const nx = clamp(tc.cx + Math.cos(a) * rad * 1.12, 0.07, 0.93);
        const ny = clamp(tc.cy + Math.sin(a) * rad * 0.92, 0.09, 0.91);
        const mag = Math.log10(Math.max(10, r.stars || 10));
        const radius = clamp(1.9 + (mag - 1) * 0.95, 2.0, 5.4);
        return {
          repo: r,
          nx,
          ny,
          x: nx * w,
          y: ny * h,
          r: radius,
          phase: rng() * Math.PI * 2,
          speed: 0.7 + rng() * 1.2,
        };
      });
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      w = Math.max(260, rect.width);
      h = Math.max(260, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!stars.length) layoutStars();
      else {
        stars.forEach((s) => {
          s.x = s.nx * w;
          s.y = s.ny * h;
        });
      }
    };
    resize();
    window.addEventListener('resize', debounce(resize, 120), { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      }).observe(stage);
    }

    // Sky theme pills interaction
    const skyPills = $$('[data-sky-theme]');
    skyPills.forEach((pill) => {
      const tk = pill.dataset.skyTheme;
      pill.addEventListener('mouseenter', () => {
        activeSkyTheme = tk;
        skyPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      });
      pill.addEventListener('mouseleave', () => {
        if (!pill.dataset.pinned) {
          activeSkyTheme = '';
          skyPills.forEach((p) => p.classList.remove('is-active'));
        }
      });
      pill.addEventListener('click', () => {
        const wasPinned = pill.dataset.pinned === '1';
        skyPills.forEach((p) => {
          delete p.dataset.pinned;
          p.classList.remove('is-active');
        });
        if (!wasPinned) {
          pill.dataset.pinned = '1';
          pill.classList.add('is-active');
          activeSkyTheme = tk;
        } else {
          activeSkyTheme = '';
        }
      });
    });

    const updateTip = (s) => {
      if (!tip) return;
      if (!s) {
        tip.hidden = true;
        return;
      }
      const r = s.repo;
      const tc = themeColor(THEME_BY_KEY[r.theme]);
      tip.innerHTML = `
        <div class="st-top">
          <span class="st-theme" style="--st-c:${tc.color}"><i></i>${escapeHtml(repoThemeLabel(r))}</span>
          <span>#${escapeHtml(r.idx)}</span>
        </div>
        <strong class="st-name">${escapeHtml(r.name)}</strong>
        <span class="st-sub">${escapeHtml(r.subtitle)}</span>
        <div class="st-foot">
          <span>★ ${fmtNum(r.stars)}</span>
          <span>${escapeHtml(S().openCta)} ↗</span>
        </div>`;
      const tx = clamp(s.x, 134, w - 134);
      const below = s.y < 156;
      tip.classList.toggle('is-below', below);
      tip.style.left = `${tx}px`;
      tip.style.top = `${s.y}px`;
      tip.hidden = false;
    };

    const findNearest = (x, y) => {
      let best = null;
      let bestD = 22;
      for (const s of stars) {
        const d = Math.hypot(s.x - x, s.y - y);
        if (d < bestD) {
          bestD = d;
          best = s;
        }
      }
      return best;
    };

    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = true;

      if (coordsEl) {
        const raH = Math.floor((pointer.x / w) * 24);
        const raM = Math.floor((((pointer.x / w) * 24) % 1) * 60);
        const dec = Math.round((0.5 - pointer.y / h) * 180);
        const sign = dec >= 0 ? '+' : '';
        coordsEl.textContent = `RA ${String(raH).padStart(2, '0')}h ${String(raM).padStart(2, '0')}m · DEC ${sign}${dec}°`;
      }

      const found = findNearest(pointer.x, pointer.y);
      if (found !== hovered) {
        hovered = found;
        stage.style.cursor = hovered ? 'pointer' : 'crosshair';
        updateTip(hovered);
      }
    });

    stage.addEventListener('mouseleave', () => {
      pointer.inside = false;
      hovered = null;
      stage.style.cursor = 'crosshair';
      updateTip(null);
    });

    stage.addEventListener('click', () => {
      if (hovered) {
        window.location.href = repoHref(hovered.repo.slug);
      }
    });

    let last = 0;
    const render = (now) => {
      requestAnimationFrame(render);
      if (!visible) return;
      if (now - last < 33) return; // 30fps cap
      last = now;

      const light = isLight();
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.min(w, h) * 0.44;

      // 1. Equatorial Graticule Rings & Degree Ticks
      ctx.save();
      ctx.strokeStyle = light ? 'rgba(23,21,18,0.08)' : 'rgba(242,234,216,0.08)';
      ctx.lineWidth = 1;
      [0.34, 0.67, 1].forEach((f, idx) => {
        ctx.beginPath();
        ctx.setLineDash(idx === 1 ? [3, 5] : []);
        ctx.arc(cx, cy, maxR * f, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Polar crosshairs
      ctx.beginPath();
      ctx.moveTo(cx - maxR - 14, cy);
      ctx.lineTo(cx + maxR + 14, cy);
      ctx.moveTo(cx, cy - maxR - 14);
      ctx.lineTo(cx, cy + maxR + 14);
      ctx.stroke();

      // Subtle degree ticks around outer ring
      ctx.strokeStyle = light ? 'rgba(166,98,23,0.28)' : 'rgba(232,182,104,0.28)';
      for (let deg = 0; deg < 360; deg += 15) {
        const rad = (deg * Math.PI) / 180;
        const len = deg % 90 === 0 ? 8 : 4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(rad) * (maxR - len), cy + Math.sin(rad) * (maxR - len));
        ctx.lineTo(cx + Math.cos(rad) * maxR, cy + Math.sin(rad) * maxR);
        ctx.stroke();
      }
      ctx.restore();

      // Determine highlighted theme
      const focusTheme = hovered ? hovered.repo.theme : activeSkyTheme;

      // 2. Draw constellation lines for focused theme
      if (focusTheme) {
        const group = stars.filter((s) => s.repo.theme === focusTheme);
        const tc = themeColor(THEME_BY_KEY[focusTheme]);
        ctx.save();
        ctx.strokeStyle = `rgba(${tc.rgb}, ${light ? 0.34 : 0.42})`;
        ctx.lineWidth = 1;
        for (let i = 0; i < group.length; i++) {
          const a = group[i];
          let nearest = null;
          let minD = 120;
          for (let j = i + 1; j < group.length; j++) {
            const b = group[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < minD) {
              minD = d;
              nearest = b;
            }
          }
          if (nearest) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(nearest.x, nearest.y);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // 3. Draw 156 stars
      for (const s of stars) {
        const tc = themeColor(THEME_BY_KEY[s.repo.theme]);
        const isFocus = !focusTheme || s.repo.theme === focusTheme;
        const isHov = s === hovered;
        const pulse = REDUCED ? 0 : Math.sin(t * s.speed + s.phase) * 0.18;
        const alpha = isHov ? 1 : isFocus ? 0.88 + pulse * 0.12 : 0.18;
        const rad = isHov ? s.r * 1.65 : s.r * (1 + pulse * 0.12);

        if (isHov || (focusTheme && isFocus && s.r > 3.6)) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, rad * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${tc.rgb}, ${isHov ? 0.24 : 0.12})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, rad, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${tc.rgb}, ${alpha.toFixed(2)})`;
        ctx.fill();

        if (isHov) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, rad + 5, 0, Math.PI * 2);
          ctx.strokeStyle = tc.color;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }

      // 4. Occasional shooting star
      if (!REDUCED) {
        if (!shooter && now > nextShootAt) {
          shooter = {
            x: w * (0.15 + Math.random() * 0.55),
            y: h * (0.08 + Math.random() * 0.35),
            vx: 5.5 + Math.random() * 3.5,
            vy: 2.2 + Math.random() * 2.2,
            life: 0,
            max: 24,
          };
          nextShootAt = now + 4500 + Math.random() * 5000;
        }
        if (shooter) {
          shooter.x += shooter.vx;
          shooter.y += shooter.vy;
          shooter.life += 1;
          const p = shooter.life / shooter.max;
          const a = Math.sin(p * Math.PI) * (light ? 0.55 : 0.75);
          ctx.save();
          const grad = ctx.createLinearGradient(
            shooter.x,
            shooter.y,
            shooter.x - shooter.vx * 8,
            shooter.y - shooter.vy * 8
          );
          grad.addColorStop(0, light ? `rgba(166,98,23,${a})` : `rgba(232,182,104,${a})`);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shooter.x, shooter.y);
          ctx.lineTo(shooter.x - shooter.vx * 8, shooter.y - shooter.vy * 8);
          ctx.stroke();
          ctx.restore();
          if (shooter.life >= shooter.max) shooter = null;
        }
      }
    };
    if (REDUCED) render(0);
    else requestAnimationFrame(render);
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
  /* Vitrin Generative Art Canvases (orbit, ribbon, prism)               */
  /* DPR <= 1.35; 60fps idle, ~45fps during scroll (never frozen)        */
  /* ------------------------------------------------------------------ */
  function initFeatureArts() {
    artCleanups.forEach((fn) => fn());
    artCleanups = [];

    const canvases = $$('.feature-art');
    if (!canvases.length) return;

    canvases.forEach((canvas) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const kind = canvas.dataset.art || 'orbit';
      const themeKey = canvas.dataset.theme || 'ajan';

      let w = 0;
      let h = 0;
      let visible = true;
      let dead = false;
      let rafId = 0;

      const resize = () => {
        if (dead) return;
        const rect = canvas.getBoundingClientRect();
        w = Math.max(120, rect.width);
        h = Math.max(120, rect.height);
        const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      const onResize = debounce(resize, 150);
      window.addEventListener('resize', onResize, { passive: true });

      let io = null;
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver((entries) => {
          visible = entries[0]?.isIntersecting ?? true;
        });
        io.observe(canvas);
      }

      artCleanups.push(() => {
        dead = true;
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        if (io) io.disconnect();
      });

      let last = 0;
      const draw = (now) => {
        if (dead) return;
        rafId = requestAnimationFrame(draw);
        if (!visible) return;
        const minDelta = isScrolling ? 22 : 16; // ~45fps scroll, 60fps idle
        if (now - last < minDelta) return;
        last = now;

        const t = now * 0.0008;
        const light = isLight();
        const tc = themeColor(THEME_BY_KEY[themeKey]);
        const inkRgb = light ? '23,21,18' : '242,234,216';
        ctx.clearRect(0, 0, w, h);

        const cx = w * 0.5;
        const cy = h * 0.5;

        if (kind === 'orbit') {
          const baseR = Math.min(w, h) * 0.36;
          // Radial brass rings
          [0.42, 0.72, 1].forEach((f, idx) => {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(-0.32 + idx * 0.24 + t * (idx % 2 ? -0.14 : 0.16));
            ctx.strokeStyle = `rgba(${idx === 2 ? tc.rgb : inkRgb}, ${idx === 2 ? 0.55 : 0.16})`;
            ctx.lineWidth = idx === 2 ? 1.5 : 1;
            ctx.beginPath();
            ctx.ellipse(0, 0, baseR * f * 1.25, baseR * f * 0.52, 0, 0, Math.PI * 2);
            ctx.stroke();

            const ang = t * (1.2 - idx * 0.28) + idx * 2.1;
            const px = Math.cos(ang) * baseR * f * 1.25;
            const py = Math.sin(ang) * baseR * f * 0.52;
            ctx.fillStyle = tc.color;
            ctx.beginPath();
            ctx.arc(px, py, 3.6 + idx * 0.7, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
          // Central star core
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 34);
          g.addColorStop(0, `rgba(${tc.rgb}, 0.45)`);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, 34, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = tc.color;
          ctx.beginPath();
          ctx.arc(cx, cy, 6, 0, Math.PI * 2);
          ctx.fill();
        } else if (kind === 'ribbon') {
          const lines = 7;
          for (let i = 0; i < lines; i++) {
            const frac = i / (lines - 1);
            ctx.beginPath();
            for (let x = 0; x <= w; x += 6) {
              const nx = x / w;
              const y =
                cy +
                Math.sin(nx * Math.PI * 2.4 + t * 1.4 + i * 0.42) * (h * 0.22) +
                Math.cos(nx * Math.PI * 1.2 - t + i * 0.3) * (h * 0.1);
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = i === 3 ? tc.color : `rgba(${tc.rgb}, ${(0.18 + frac * 0.34).toFixed(2)})`;
            ctx.lineWidth = i === 3 ? 2 : 1.1;
            ctx.stroke();
          }
        } else {
          // prism: rotating refractive wireframe crystal
          const R = Math.min(w, h) * 0.32;
          const pts = [];
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + t * 0.55;
            pts.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R * 0.72]);
          }
          const top = [cx + Math.sin(t * 0.7) * 14, cy - R * 0.92];
          const bot = [cx - Math.sin(t * 0.7) * 14, cy + R * 0.92];

          ctx.strokeStyle = `rgba(${tc.rgb}, 0.55)`;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
          ctx.closePath();
          ctx.stroke();

          pts.forEach((p, idx) => {
            ctx.strokeStyle = idx % 2 === 0 ? tc.color : `rgba(${inkRgb}, 0.22)`;
            ctx.beginPath();
            ctx.moveTo(top[0], top[1]);
            ctx.lineTo(p[0], p[1]);
            ctx.lineTo(bot[0], bot[1]);
            ctx.stroke();
          });
          ctx.fillStyle = tc.color;
          [top, bot].forEach((p) => {
            ctx.beginPath();
            ctx.arc(p[0], p[1], 3.2, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      };
      if (REDUCED) draw(0);
      else requestAnimationFrame(draw);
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

      grid.classList.toggle('is-list', state.view === 'list');
      if (!list.length) {
        grid.innerHTML = '';
        if (emptyEl) emptyEl.hidden = false;
        return;
      }
      if (emptyEl) emptyEl.hidden = true;

      grid.innerHTML = list
        .map(
          (r) => `<a class="repo-card" href="${escapeHtml(repoHref(r.slug))}" style="${accentStyle(r)}">
            <div class="rc-top">
              <div class="rc-left">
                <span class="rc-no">#${escapeHtml(r.idx)}</span>
                <span class="rc-theme"><i></i>${escapeHtml(repoThemeLabel(r))}</span>
              </div>
              <span class="rc-stars"><span aria-hidden="true">★</span>${fmtNum(r.stars)}</span>
            </div>
            <h3 class="rc-name">${escapeHtml(r.name)}</h3>
            <p class="rc-sub">${escapeHtml(r.subtitle)}</p>
            <div class="rc-verdict">
              <span class="rc-vbadge">${escapeHtml(S().yes)}</span>
              <p class="rc-vtext">${escapeHtml(r.verdict_use)}</p>
            </div>
            <div class="rc-foot">
              <div class="rc-tags">
                <span>${escapeHtml(r.language || '—')}</span>
                <span>·</span>
                <span>${escapeHtml(r.license || S().noLicense)}</span>
              </div>
              <span class="rc-arrow" aria-hidden="true">↗</span>
            </div>
          </a>`
        )
        .join('');
    };

    chipsWrap.addEventListener('click', e => {
      const btn = e.target.closest('.theme-chip');
      if (btn) { state.theme = btn.dataset.theme; render(); }
    });
    searchInput.addEventListener('input', () => { state.q = searchInput.value; render(); });
    sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; render(); });
    viewBtns.forEach(b => b.addEventListener('click', () => { state.view = b.dataset.view; render(); }));
    clearBtn?.addEventListener('click', () => {
      state.theme = 'all';
      state.q = searchInput.value = '';
      render();
    });
    window.addEventListener('popstate', () => { readState(); render(); });
    readState();
    render();
  }

  /* Command Palette (Cmd+K / /) + Random Repo (R)                       */
  /* ------------------------------------------------------------------ */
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
    const renderList = () => {
      const q = input.value.trim();
      results = q ? searchRepos(q) : REPOS.slice().sort((a,b) => b.stars - a.stars).slice(0,14);
      selected = 0;

      if (!results.length) {
        listEl.innerHTML = `<div class="pal-empty">${escapeHtml(S().noMatch)}</div>`;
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
    };

    const syncSelection = () => {
      const items = $$('.pal-item', listEl);
      items.forEach((el, i) => {
        el.classList.toggle('is-selected', i === selected);
        if (i === selected) el.scrollIntoView({ block: 'nearest' });
      });
    };

    let opener;
    const background = [];
    const open = event => {
      opener = event?.currentTarget || document.activeElement;
      root.hidden = false;
      for (let node = root; node.parentElement && node !== document.body; node = node.parentElement) {
        for (const sibling of node.parentElement.children) {
          if (sibling !== node && !sibling.inert) {
            sibling.inert = true;
            background.push(sibling);
          }
        }
      }
      input.value = '';
      renderList();
      input.focus();
    };
    const close = () => {
      root.hidden = true;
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
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
          label.textContent = orig;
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
      const hit = e.target.closest('a, button, select, input, .obs-stage');
      el.classList.toggle('is-hover', Boolean(hit));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */
  initLang();
  initTheme();
  initIntro();
  initScrollChrome();
  initBackToTop();
  initShowcase();
  initReveal();
  initCounters();
  initHeroScatter();
  initAurora();
  initStarMap();
  initFeatureArts();
  initCatalog();
  initPalette();
  initCopyButtons();
  initDetail();
  initCursor();
})();
