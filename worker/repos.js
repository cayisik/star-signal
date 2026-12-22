// Search and review access over the generated dist/mcp-data bundle.

const ASSET_ORIGIN = "https://assets.local";

export function fold(s) {
  return String(s ?? "")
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
}

function assetFetch(env, path) {
  return env.ASSETS.fetch(new Request(ASSET_ORIGIN + path));
}

export async function loadIndex(env) {
  const res = await assetFetch(env, "/mcp-data/index.json");
  if (!res.ok) {
    throw new Error(`Failed to load mcp-data/index.json (${res.status})`);
  }
  return res.json();
}

function normalizeLimit(value, fallback = 10) {
  if (value === undefined || value === null || value === "") return fallback;
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(50, Math.max(1, Math.trunc(n)));
}

function normalizeLang(lang) {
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

function themeFields(repo, theme) {
  return [repo.theme, theme?.label, theme?.label_en, theme?.key].map(fold).join(" ");
}

function repoFields(repo, theme) {
  const useCases = [...(repo.use_cases?.tr || []), ...(repo.use_cases?.en || [])];
  return {
    name: fold(`${repo.slug} ${repo.name}`),
    title: fold(`${repo.title?.tr || ""} ${repo.title?.en || ""}`),
    theme: themeFields(repo, theme),
    body: fold(`${repo.summary?.tr || ""} ${repo.summary?.en || ""} ${useCases.join(" ")}`),
    verdict: fold(
      `${repo.verdict_use?.tr || ""} ${repo.verdict_use?.en || ""} ` +
        `${repo.verdict_skip?.tr || ""} ${repo.verdict_skip?.en || ""}`,
    ),
  };
}

function scoreRepo(repo, terms, themeByKey) {
  if (!terms.length) return 0;
  const fields = repoFields(repo, themeByKey.get(fold(repo.theme)));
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

function buildThemeMap(index) {
  return new Map((index.themes || []).map((t) => [fold(t.key), t]));
}

export function searchRepos(index, { query = "", theme, language, lang = "tr", limit = 10 } = {}) {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  const themeByKey = buildThemeMap(index);
  const themeFilter = theme ? fold(theme) : "";
  const langFilter = language ? fold(language) : "";
  const matched = [];

  for (const repo of index.repos || []) {
    if (themeFilter && fold(repo.theme) !== themeFilter) continue;
    if (langFilter && fold(repo.language || "") !== langFilter) continue;
    const fields = repoFields(repo, themeByKey.get(fold(repo.theme)));
    const haystack = `${fields.name} ${fields.title} ${fields.theme} ${fields.body} ${fields.verdict}`;
    if (!terms.every((term) => haystack.includes(term))) continue;
    matched.push({ repo, score: scoreRepo(repo, terms, themeByKey) });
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
