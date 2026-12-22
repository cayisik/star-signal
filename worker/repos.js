// Search and review access over the generated dist/mcp-data bundle.

const ASSET_ORIGIN = "https://assets.local";
const FOLD_CACHE_MAX = 5000;
const FOLD_CACHE_KEY_MAX = 256;
const foldCache = new Map();
let indexPromise = null;

export function foldCacheSize() {
  return foldCache.size;
}

export function resetIndexCache() {
  indexPromise = null;
}

export function fold(s) {
  const key = String(s ?? "");
  const cacheable = key.length <= FOLD_CACHE_KEY_MAX;
  if (cacheable) {
    const cached = foldCache.get(key);
    if (cached !== undefined) return cached;
  }
  const out = key
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .toLowerCase()
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
  if (cacheable) {
    if (foldCache.size >= FOLD_CACHE_MAX) foldCache.clear();
    foldCache.set(key, out);
  }
  return out;
}

function assetFetch(env, path) {
  return env.ASSETS.fetch(new Request(ASSET_ORIGIN + path));
}

function prefoldIndex(index) {
  const themeTextByKey = buildThemeTextMap(index);
  for (const repo of index.repos || []) {
    Object.defineProperty(repo, "_folded", {
      value: repoFields(repo, themeTextByKey.get(fold(repo.theme))),
      enumerable: false,
      configurable: true,
    });
  }
  return index;
}

export function loadIndex(env) {
  if (!indexPromise) {
    const pending = (async () => {
      const res = await assetFetch(env, "/mcp-data/index.json");
      if (!res.ok) {
        throw new Error(`Failed to load mcp-data/index.json (${res.status})`);
      }
      return prefoldIndex(await res.json());
    })();
    indexPromise = pending;
    pending.catch(() => {
      if (indexPromise === pending) {
        indexPromise = null;
      }
    });
  }
  return indexPromise;
}

function normalizeLimit(value, fallback = 10) {
  let n;
  if (typeof value === "number") n = value;
  else if (typeof value === "string" && value.trim() !== "") n = Number(value);
  else return fallback;
  if (!Number.isFinite(n)) return fallback;
  return Math.min(50, Math.max(1, Math.trunc(n)));
}

export function normalizeLang(lang) {
  return lang === "en" ? "en" : "tr";
}

function localized(repo, field, lang) {
  const value = repo?.[field];
  if (!value) return Array.isArray(value) ? [] : "";
  const tr = value.tr ?? (Array.isArray(value) ? [] : "");
  if (lang !== "en") return tr;
  const en = value.en;
  if (Array.isArray(en)) return en.length ? en : tr;
  return typeof en === "string" && en.trim() ? en : tr;
}

export function compactCard(repo, lang = "tr") {
  const l = normalizeLang(lang);
  return {
    slug: repo.slug,
    name: repo.name,
    title: localized(repo, "title", l),
    url: repo.url,
    language: repo.language || "",
    stars: repo.stars || 0,
    theme: repo.theme,
    summary: localized(repo, "summary", l),
    verdict_use: localized(repo, "verdict_use", l),
    verdict_skip: localized(repo, "verdict_skip", l),
    has_en: Boolean(repo.has_en),
  };
}

export function findRepo(index, slug) {
  if (typeof slug !== "string") return null;
  const trimmed = slug.trim();
  if (!trimmed) return null;
  const repos = index?.repos || [];
  const exact = repos.find((r) => r.slug === trimmed);
  if (exact) return exact;
  const folded = fold(trimmed);
  return repos.find((r) => fold(r.slug) === folded) || null;
}

function buildThemeTextMap(index) {
  const map = new Map();
  for (const theme of index.themes || []) {
    map.set(fold(theme.key), fold(`${theme.key || ""} ${theme.label || ""} ${theme.label_en || ""}`));
  }
  return map;
}

function repoFields(repo, themeText) {
  const useCasesValue = repo.use_cases || {};
  const useCases = [...(useCasesValue.tr || []), ...(useCasesValue.en || [])];
  return {
    name: fold(`${repo.slug} ${repo.name}`),
    title: fold(`${repo.title?.tr || ""} ${repo.title?.en || ""}`),
    theme: `${fold(repo.theme)} ${themeText || ""}`.trim(),
    body: fold(`${repo.summary?.tr || ""} ${repo.summary?.en || ""} ${useCases.join(" ")}`),
    verdict: fold(
      `${repo.verdict_use?.tr || ""} ${repo.verdict_use?.en || ""} ` +
        `${repo.verdict_skip?.tr || ""} ${repo.verdict_skip?.en || ""}`,
    ),
  };
}

function scoreFields(fields, terms) {
  let score = 0;
  for (const term of terms) {
    if (fields.name.includes(term)) score += 6;
    if (fields.title.includes(term)) score += 4;
    if (fields.theme.includes(term)) score += 3;
    if (fields.body.includes(term)) score += 2;
    if (fields.verdict.includes(term)) score += 1;
  }
  return score;
}

export function searchRepos(index, { query = "", theme, language, lang = "tr", limit = 10 } = {}) {
  const terms = [...new Set(fold(query).split(/\s+/).filter(Boolean))];
  const themeFilter = theme ? fold(theme) : "";
  const langFilter = language ? fold(language) : "";
  const needsThemeMap = terms.length > 0 && (index.repos || []).some((repo) => !repo._folded);
  const themeTextByKey = needsThemeMap ? buildThemeTextMap(index) : null;
  const matched = [];

  for (const repo of index.repos || []) {
    if (themeFilter && fold(repo.theme) !== themeFilter) continue;
    if (langFilter && fold(repo.language || "") !== langFilter) continue;
    let score = 0;
    if (terms.length) {
      const fields = repo._folded || repoFields(repo, themeTextByKey.get(fold(repo.theme)));
      const haystack = `${fields.name} ${fields.title} ${fields.theme} ${fields.body} ${fields.verdict}`;
      if (!terms.every((term) => haystack.includes(term))) continue;
      score = scoreFields(fields, terms);
    }
    matched.push({ repo, score });
  }

  matched.sort(
    (a, b) =>
      b.score - a.score ||
      (b.repo.stars || 0) - (a.repo.stars || 0) ||
      (a.repo.slug < b.repo.slug ? -1 : a.repo.slug > b.repo.slug ? 1 : 0),
  );
  const results = matched.slice(0, normalizeLimit(limit)).map(({ repo }) => compactCard(repo, lang));
  return { total: matched.length, results };
}

export function topPicks(index, { theme, lang = "tr", limit = 10 } = {}) {
  const themeFilter = theme ? fold(theme) : "";
  const filtered = (index.repos || []).filter((repo) => !themeFilter || fold(repo.theme) === themeFilter);
  filtered.sort(
    (a, b) =>
      (b.stars || 0) - (a.stars || 0) ||
      (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0),
  );
  const results = filtered.slice(0, normalizeLimit(limit)).map((repo) => compactCard(repo, lang));
  return { total: filtered.length, results };
}

export function listThemes(index) {
  return { themes: index.themes || [] };
}

export async function readReview(env, repo, lang = "tr") {
  const wantsEn = lang === "en";
  const slug = encodeURIComponent(repo.slug);

  if (wantsEn && repo.has_en) {
    const enRes = await assetFetch(env, `/mcp-data/reviews/${slug}.en.md`);
    if (enRes.ok) return { text: await enRes.text(), lang: "en", fallback: false };
  }

  const trRes = await assetFetch(env, `/mcp-data/reviews/${slug}.tr.md`);
  if (!trRes.ok) {
    throw new Error(`Review not found for ${repo.slug} (${trRes.status})`);
  }
  return { text: await trRes.text(), lang: "tr", fallback: wantsEn };
}
