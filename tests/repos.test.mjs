import test from "node:test";
import assert from "node:assert/strict";

import {
  compactCard,
  findRepo,
  fold,
  listThemes,
  loadIndex,
  readReview,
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

test("loadIndex parses the asset JSON and rejects on 404", async () => {
  const loaded = await loadIndex(fakeEnv());
  assert.equal(loaded.repos.length, 3);
  await assert.rejects(() => loadIndex(fakeEnv({})), /index\.json|404/);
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
  assert.deepEqual(searchRepos(index, { query: "" }).results.map((r) => r.slug), ["goose", "cinetic", "aegis"]);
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

test("compactCard falls back to TR when an EN field is empty", () => {
  const goose = findRepo(index, "goose");
  const card = compactCard(goose, "en");
  assert.equal(card.title, "goose — agent");
  assert.equal(card.summary, "genel amaçlı ajan");
  const aegis = compactCard(findRepo(index, "aegis"), "tr");
  assert.equal(aegis.title, "Aegis — metod paketi");
  assert.equal(aegis.has_en, true);
});
