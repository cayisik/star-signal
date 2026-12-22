import test from "node:test";
import assert from "node:assert/strict";

import * as reposModule from "../worker/repos.js";
import {
  compactCard,
  findRepo,
  fold,
  foldCacheSize,
  listThemes,
  loadIndex,
  readReview,
  resetIndexCache,
  searchRepos,
  topPicks,
} from "../worker/repos.js";

const index = {
  themes: [
    { key: "ajan", label: "Ajan becerileri ve harness", label_en: "Agent skills & harness", description: "x", count: 2 },
    { key: "video", label: "Video ve animasyon", label_en: "Video & animation", description: "y", count: 1 },
  ],
  repos: [
    {
      slug: "aegis", name: "Aegis", url: "u1", language: "Python", license: "MIT", stars: 1470, theme: "ajan",
      title: { tr: "Aegis — metod paketi", en: "Aegis — method pack" },
      summary: { tr: "kanıta dayalı disiplin", en: "evidence discipline" },
      use_cases: { tr: ["refactor"], en: ["refactor"] },
      verdict_use: { tr: "Kullan", en: "Use" }, verdict_skip: { tr: "Kullanma", en: "Skip" }, has_en: true,
    },
    {
      slug: "cinetic", name: "Cinetic", url: "u2", language: "TypeScript", license: "MIT", stars: 9333, theme: "video",
      title: { tr: "Cinetic — video", en: "Cinetic — video" },
      summary: { tr: "kodla video", en: "code video" },
      use_cases: { tr: ["launch film"], en: ["launch film"] },
      verdict_use: { tr: "Kullan", en: "Use" }, verdict_skip: { tr: "Kullanma", en: "Skip" }, has_en: true,
    },
    {
      slug: "goose", name: "goose", url: "u3", language: "Rust", license: "Apache-2.0", stars: 58019, theme: "ajan",
      title: { tr: "goose — ajan", en: "goose — agent" },
      summary: { tr: "genel amaçlı ajan", en: "" },
      use_cases: { tr: ["otomasyon"], en: [] },
      verdict_use: { tr: "Kullan", en: "Use" }, verdict_skip: { tr: "Kullanma", en: "Skip" }, has_en: false,
    },
  ],
};

const files = {
  "/mcp-data/index.json": JSON.stringify(index),
  "/mcp-data/reviews/aegis.tr.md": "# Aegis TR",
  "/mcp-data/reviews/aegis.en.md": "# Aegis EN",
  "/mcp-data/reviews/cinetic.tr.md": "# Cinetic TR",
  "/mcp-data/reviews/cinetic.en.md": "# Cinetic EN",
  "/mcp-data/reviews/goose.tr.md": "# goose TR",
};

function fakeEnv(fileMap = files) {
  return {
    ASSETS: {
      async fetch(request) {
        const path = new URL(request.url).pathname;
        if (Object.hasOwn(fileMap, path)) return new Response(fileMap[path], { status: 200 });
        return new Response("not found", { status: 404 });
      },
    },
  };
}

test("fold lowercases and strips Turkish diacritics", () => {
  assert.equal(fold("Kullanım İçin ŞÖN"), "kullanim icin son");
});

test("fold does not cache keys longer than 256 characters", () => {
  const shortKey = `unique-short-key-${"a".repeat(200)}`;
  const beforeShort = foldCacheSize();
  assert.equal(fold(shortKey), shortKey);
  assert.equal(foldCacheSize(), beforeShort + 1);
  assert.equal(fold(shortKey), shortKey);
  assert.equal(foldCacheSize(), beforeShort + 1);

  const longKey = "İ".repeat(257);
  const beforeLong = foldCacheSize();
  assert.equal(fold(longKey), "i".repeat(257));
  assert.equal(foldCacheSize(), beforeLong);
});

test("loadIndex parses the asset JSON and rejects on 404", async () => {
  resetIndexCache();
  const loaded = await loadIndex(fakeEnv());
  assert.equal(loaded.repos.length, 3);
  assert.ok(loaded.repos.every((repo) => repo._folded && typeof repo._folded.body === "string"));
  resetIndexCache();
  await assert.rejects(() => loadIndex(fakeEnv({})), /index\.json|404/);
});

test("loadIndex caches the index across calls and clears cache on failure", async () => {
  resetIndexCache();
  let fetches = 0;
  const countingEnv = {
    ASSETS: {
      async fetch(request) {
        fetches += 1;
        const path = new URL(request.url).pathname;
        if (Object.hasOwn(files, path)) return new Response(files[path], { status: 200 });
        return new Response("not found", { status: 404 });
      },
    },
  };

  const [first, second] = await Promise.all([loadIndex(countingEnv), loadIndex(countingEnv)]);
  const third = await loadIndex(countingEnv);
  assert.equal(fetches, 1);
  assert.equal(first.repos.length, 3);
  assert.strictEqual(first, second);
  assert.strictEqual(second, third);

  // Failure clears cache so a subsequent call retries and succeeds.
  resetIndexCache();
  await assert.rejects(() => loadIndex(fakeEnv({})), /index\.json|404/);
  const recovered = await loadIndex(countingEnv);
  assert.equal(fetches, 2);
  assert.equal(recovered.repos.length, 3);
});

test("searchRepos matches keywords across TR/EN with diacritic folding", () => {
  assert.deepEqual(searchRepos(index, { query: "video" }).results.map((r) => r.slug), ["cinetic"]);
  assert.deepEqual(searchRepos(index, { query: "kanita" }).results.map((r) => r.slug), ["aegis"]);
});

test("searchRepos filters by theme and language and sorts by score then stars", () => {
  assert.deepEqual(searchRepos(index, { theme: "ajan" }).results.map((r) => r.slug), ["goose", "aegis"]);
  assert.deepEqual(searchRepos(index, { language: "typescript" }).results.map((r) => r.slug), ["cinetic"]);
  assert.deepEqual(searchRepos(index, { query: "ajan", theme: "ajan" }).results.map((r) => r.slug), ["goose", "aegis"]);
  assert.deepEqual(searchRepos(index, { query: "", theme: "video" }).results.map((r) => r.slug), ["cinetic"]);
});

test("searchRepos returns localized cards", () => {
  const card = searchRepos(index, { query: "video", lang: "en" }).results[0];
  assert.equal(card.title, "Cinetic — video");
  assert.equal(card.summary, "code video");
  assert.equal(card.verdict_use, "Use");
});

test("searchRepos clamps limits and reports total before limiting", () => {
  const one = searchRepos(index, { theme: "ajan", limit: 1 });
  assert.equal(one.total, 2);
  assert.equal(one.results.length, 1);
  assert.equal(searchRepos(index, { theme: "ajan", limit: 0 }).results.length, 1);
  assert.equal(searchRepos(index, { limit: 999 }).results.length, 3);
  assert.equal(searchRepos(index, { limit: "abc" }).results.length, 3);
  assert.equal(searchRepos(index, { limit: "   " }).results.length, 3);
  assert.equal(searchRepos(index, { limit: true }).results.length, 3);
  assert.equal(searchRepos(index, { limit: [5] }).results.length, 3);
  assert.equal(searchRepos(index, { limit: -3 }).results.length, 1);
  assert.deepEqual(searchRepos(index, { query: "" }).results.map((r) => r.slug), ["goose", "cinetic", "aegis"]);
});

test("searchRepos clamps limit to 50 for large result sets", () => {
  const repos = Array.from({ length: 60 }, (_, i) => ({
    slug: `r${String(i).padStart(2, "0")}`,
    name: `R${i}`,
    url: "u",
    language: "Python",
    license: "MIT",
    stars: i,
    theme: "ajan",
    title: { tr: "", en: "" },
    summary: { tr: "", en: "" },
    use_cases: { tr: [], en: [] },
    verdict_use: { tr: "", en: "" },
    verdict_skip: { tr: "", en: "" },
    has_en: false,
  }));
  const out = searchRepos({ themes: index.themes, repos }, { query: "", limit: 999 });
  assert.equal(out.total, 60);
  assert.equal(out.results.length, 50);
  assert.equal(out.results[0].slug, "r59");
  assert.equal(out.results[49].slug, "r10");
});

test("normalizeLang defaults to tr and only accepts en", () => {
  assert.equal(typeof reposModule.normalizeLang, "function");
  assert.equal(reposModule.normalizeLang("en"), "en");
  assert.equal(reposModule.normalizeLang("tr"), "tr");
  assert.equal(reposModule.normalizeLang(undefined), "tr");
  assert.equal(reposModule.normalizeLang("de"), "tr");
});

test("findRepo trims and matches case-insensitively", () => {
  assert.equal(findRepo(index, " Aegis ")?.slug, "aegis");
  assert.equal(findRepo(index, "yok"), null);
});

test("topPicks sorts by stars, filters theme and limits", () => {
  const picks = topPicks(index, { theme: "ajan" });
  assert.deepEqual(picks.results.map((r) => r.slug), ["goose", "aegis"]);
  assert.equal(picks.total, 2);
  const one = topPicks(index, { theme: "ajan", limit: 1 });
  assert.equal(one.results.length, 1);
});

test("listThemes returns the theme list", () => {
  const payload = listThemes(index);
  assert.equal(payload.themes.length, 2);
  assert.equal(payload.themes[0].label_en, "Agent skills & harness");
});

test("readReview reads TR and EN reviews and falls back to TR", async () => {
  const env = fakeEnv();
  const aegis = findRepo(index, "aegis");
  const goose = findRepo(index, "goose");
  assert.deepEqual(await readReview(env, aegis, "tr"), { text: "# Aegis TR", lang: "tr", fallback: false });
  assert.deepEqual(await readReview(env, aegis, "en"), { text: "# Aegis EN", lang: "en", fallback: false });
  assert.deepEqual(await readReview(env, goose, "en"), { text: "# goose TR", lang: "tr", fallback: true });
  await assert.rejects(() => readReview(env, { slug: "missing", has_en: false }, "tr"), /404|review/i);
});

test("readReview falls back to TR when has_en is true but the EN asset is missing", async () => {
  const missingEn = { ...files };
  delete missingEn["/mcp-data/reviews/aegis.en.md"];
  const aegis = findRepo(index, "aegis");
  assert.deepEqual(await readReview(fakeEnv(missingEn), aegis, "en"), {
    text: "# Aegis TR",
    lang: "tr",
    fallback: true,
  });
});

test("compactCard falls back to TR when an EN field is empty", () => {
  const goose = findRepo(index, "goose");
  const card = compactCard(goose, "en");
  assert.equal(card.title, "goose — agent");
  assert.equal(card.summary, "genel amaçlı ajan");
  const aegis = compactCard(findRepo(index, "aegis"), "tr");
  assert.equal(aegis.title, "Aegis — metod paketi");
  assert.equal(aegis.has_en, true);
});

function spyRepo(overrides) {
  const reads = { title: 0, summary: 0, use_cases: 0, verdict_use: 0, verdict_skip: 0 };
  const repo = {
    slug: overrides.slug,
    name: overrides.name,
    url: "u",
    language: overrides.language || "Python",
    license: "MIT",
    stars: overrides.stars,
    theme: overrides.theme,
    has_en: true,
  };
  for (const field of Object.keys(reads)) {
    Object.defineProperty(repo, field, {
      enumerable: true,
      get() {
        reads[field] += 1;
        return overrides[field];
      },
    });
  }
  return { repo, reads };
}

function makeSpyFields(slug, name, stars, theme) {
  return spyRepo({
    slug,
    name,
    stars,
    theme,
    title: { tr: `${name} — video`, en: `${name} — video` },
    summary: { tr: "kodla video", en: "code video" },
    use_cases: { tr: ["launch film"], en: ["launch film"] },
    verdict_use: { tr: "Kullan", en: "Use" },
    verdict_skip: { tr: "Kullanma", en: "Skip" },
  });
}

test("searchRepos skips field folding on an empty query", () => {
  const a = makeSpyFields("alpha", "Alpha", 10, "ajan");
  const b = makeSpyFields("beta", "Beta", 20, "ajan");
  const spyIndex = { themes: index.themes, repos: [a.repo, b.repo] };
  const out = searchRepos(spyIndex, { query: "", limit: 1 });
  assert.equal(out.total, 2);
  assert.equal(out.results[0].slug, "beta");
  assert.equal(a.reads.use_cases, 0);
  assert.equal(b.reads.use_cases, 0);
  assert.equal(a.reads.title, 0);
  assert.equal(b.reads.title, 1);
});

test("searchRepos folds a matched repo's fields once per query", () => {
  const m = makeSpyFields("cinetic", "Cinetic", 9333, "video");
  const spyIndex = { themes: index.themes, repos: [m.repo] };
  const out = searchRepos(spyIndex, { query: "video" });
  assert.equal(out.total, 1);
  assert.equal(m.reads.use_cases, 1);
});

test("searchRepos reuses folded theme labels across repos", () => {
  const reads = { label: 0 };
  const theme = { key: "ajan", label_en: "Agent skills & harness", description: "x", count: 2 };
  Object.defineProperty(theme, "label", {
    enumerable: true,
    get() {
      reads.label += 1;
      return "Ajan becerileri";
    },
  });
  const a = makeSpyFields("alpha", "Alpha", 10, "ajan");
  const b = makeSpyFields("beta", "Beta", 20, "ajan");
  const spyIndex = { themes: [theme], repos: [a.repo, b.repo] };
  const out = searchRepos(spyIndex, { query: "ajan", limit: 1 });
  assert.equal(out.total, 2);
  assert.equal(reads.label, 1);
});
