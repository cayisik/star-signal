import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

import { recordUsage } from "../worker/usage.js";
import { handleMcp } from "../worker/mcp.js";
import worker from "../worker/index.js";

const index = {
  themes: [
    { key: "video", label: "Video ve animasyon", label_en: "Video & animation", description: "x", count: 1 },
  ],
  repos: [
    {
      slug: "cinetic",
      name: "Cinetic",
      url: "u1",
      language: "TypeScript",
      license: "MIT",
      stars: 9333,
      theme: "video",
      title: { tr: "Cinetic — video", en: "Cinetic — video" },
      summary: { tr: "kodla video", en: "code video" },
      use_cases: { tr: ["launch film"], en: ["launch film"] },
      verdict_use: { tr: "Kullan", en: "Use" },
      verdict_skip: { tr: "Kullanma", en: "Skip" },
      has_en: true,
    },
  ],
};

const files = {
  "/mcp-data/index.json": JSON.stringify(index),
  "/mcp-data/reviews/cinetic.tr.md": "# Cinetic TR",
};

function openDb() {
  const db = new DatabaseSync(":memory:");
  const schema = readFileSync(new URL("../migrations/0001_mcp_usage.sql", import.meta.url), "utf8");
  db.exec(schema);
  return {
    all() {
      return db.prepare("SELECT * FROM mcp_usage ORDER BY id").all();
    },
    prepare(sql) {
      const stmt = db.prepare(sql);
      return {
        bind(...args) {
          return {
            async run() {
              stmt.run(...args);
              return { success: true };
            },
          };
        },
      };
    },
  };
}

function makeEnv({ db, salt } = {}) {
  const env = {
    ASSETS: {
      async fetch(request) {
        const path = new URL(request.url).pathname;
        if (Object.hasOwn(files, path)) return new Response(files[path], { status: 200 });
        return new Response("not found", { status: 404 });
      },
    },
  };
  if (db) env.MCP_USAGE = db;
  if (salt !== undefined) env.MCP_USAGE_SALT = salt;
  return env;
}

function createCtx() {
  const pending = [];
  return {
    pending,
    waitUntil(promise) {
      pending.push(promise);
    },
    async settle() {
      await Promise.all(pending.splice(0));
    },
  };
}

function postRequest(body, { path = "/mcp", ip = "203.0.113.7" } = {}) {
  const headers = { "content-type": "application/json" };
  if (ip) headers["cf-connecting-ip"] = ip;
  return new Request(`https://example.test${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
}

const NOW = new Date("2026-12-22T10:45:00.000Z");

test("recordUsage stores a daily anonymized visitor hash and initialize client info", async () => {
  const db = openDb();
  const env = { MCP_USAGE: db, MCP_USAGE_SALT: "salt-1" };

  const ok = await recordUsage({
    env,
    request: postRequest({}, { ip: "203.0.113.7" }),
    event: "initialize",
    clientName: "claude-code",
    clientVersion: "1.2.3",
    now: NOW,
  });
  assert.equal(ok, true);

  const rows = db.all();
  assert.equal(rows.length, 1);
  const row = rows[0];
  assert.equal(row.day, "2026-12-22");
  assert.equal(row.created_at, "2026-12-22T10:45:00.000Z");
  assert.match(row.visitor, /^[0-9a-f]{32}$/);
  assert.ok(!row.visitor.includes("203.0.113.7"));
  assert.equal(row.event, "initialize");
  assert.equal(row.client_name, "claude-code");
  assert.equal(row.client_version, "1.2.3");
  assert.equal(row.tool, null);

  await recordUsage({
    env,
    request: postRequest({}, { ip: "203.0.113.7" }),
    event: "initialize",
    now: NOW,
  });
  await recordUsage({
    env,
    request: postRequest({}, { ip: "203.0.113.7" }),
    event: "initialize",
    now: new Date("2026-12-23T00:00:01.000Z"),
  });
  await recordUsage({
    env,
    request: postRequest({}, { ip: "203.0.113.8" }),
    event: "initialize",
    now: NOW,
  });
  await recordUsage({
    env: { ...env, MCP_USAGE_SALT: "salt-2" },
    request: postRequest({}, { ip: "203.0.113.7" }),
    event: "initialize",
    now: NOW,
  });

  const hashes = db.all().map((r) => r.visitor);
  assert.equal(hashes[0], hashes[1], "same day, IP and salt must produce the same hash");
  assert.notEqual(hashes[0], hashes[2], "a different day must rotate the hash");
  assert.notEqual(hashes[0], hashes[3], "a different IP must produce a different hash");
  assert.notEqual(hashes[0], hashes[4], "a different salt must produce a different hash");
});

test("recordUsage sanitizes fields and skips when disabled, unsupported or missing data", async () => {
  const db = openDb();
  const env = { MCP_USAGE: db, MCP_USAGE_SALT: "s" };

  await recordUsage({
    env,
    request: postRequest({}, { ip: "203.0.113.9" }),
    event: "initialize",
    clientName: "  evil\nName\u0000" + "x".repeat(100),
    clientVersion: "v".repeat(100),
    now: NOW,
  });
  let row = db.all()[0];
  assert.equal(row.client_name.length, 64);
  assert.ok(!/[\n\u0000]/.test(row.client_name));
  assert.match(row.client_name, /^evil Name x+$/);
  assert.equal(row.client_version.length, 32);

  await recordUsage({
    env,
    request: postRequest({}, { ip: "203.0.113.9" }),
    event: "tools/call",
    tool: "search_repos",
    clientName: "ignored",
    clientVersion: "ignored",
    now: NOW,
  });
  row = db.all()[1];
  assert.equal(row.event, "tools/call");
  assert.equal(row.tool, "search_repos");
  assert.equal(row.client_name, null);
  assert.equal(row.client_version, null);

  assert.equal(
    await recordUsage({ env, request: postRequest({}, { ip: "203.0.113.9" }), event: "tools/call", now: NOW }),
    false,
    "tools/call without a tool must not be logged",
  );
  assert.equal(
    await recordUsage({ env, request: postRequest({}, { ip: "203.0.113.9" }), event: "tools/list", now: NOW }),
    false,
    "only initialize and tools/call are tracked",
  );
  assert.equal(
    await recordUsage({
      env: { MCP_USAGE_SALT: "s" },
      request: postRequest({}, { ip: "203.0.113.9" }),
      event: "initialize",
      now: NOW,
    }),
    false,
  );
  assert.equal(
    await recordUsage({
      env: { MCP_USAGE: db },
      request: postRequest({}, { ip: "203.0.113.9" }),
      event: "initialize",
      now: NOW,
    }),
    false,
  );
  assert.equal(
    await recordUsage({ env, request: postRequest({}, { ip: null }), event: "initialize", now: NOW }),
    false,
  );
  assert.equal(db.all().length, 2);
});

test("handleMcp tracks initialize through waitUntil with client info", async () => {
  const db = openDb();
  const ctx = createCtx();
  const env = makeEnv({ db, salt: "s" });

  const res = await handleMcp(
    postRequest(
      {
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2025-06-18",
          capabilities: {},
          clientInfo: { name: "claude-code", version: "2.1.0" },
        },
      },
      { ip: "198.51.100.10" },
    ),
    env,
    ctx,
  );
  assert.equal(res.status, 200);
  assert.equal(ctx.pending.length, 1);
  await ctx.settle();

  const rows = db.all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].event, "initialize");
  assert.equal(rows[0].client_name, "claude-code");
  assert.equal(rows[0].client_version, "2.1.0");
});

test("handleMcp tracks known tools/call without arguments and ignores other methods or unknown tools", async () => {
  const db = openDb();
  const ctx = createCtx();
  const env = makeEnv({ db, salt: "s" });
  const send = async (body, ip = "198.51.100.11") => {
    const res = await handleMcp(postRequest(body, { ip }), env, ctx);
    await ctx.settle();
    return res;
  };

  await send({ jsonrpc: "2.0", method: "notifications/initialized" });
  await send({ jsonrpc: "2.0", id: 1, method: "ping" });
  await send({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  await send({ jsonrpc: "2.0", id: 3, method: "nope" });
  assert.equal(db.all().length, 0);

  const secretQuery = "gizli-sorgu-metni-123";
  const res = await send({
    jsonrpc: "2.0",
    id: 4,
    method: "tools/call",
    params: { name: "search_repos", arguments: { query: secretQuery } },
  });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).result.content[0].type, "text");

  await send({
    jsonrpc: "2.0",
    id: 5,
    method: "tools/call",
    params: { name: "nope", arguments: {} },
  });

  const rows = db.all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].event, "tools/call");
  assert.equal(rows[0].tool, "search_repos");
  assert.equal(rows[0].client_name, null);
  assert.equal(rows[0].client_version, null);
  assert.ok(!JSON.stringify(rows[0]).includes(secretQuery));
});

test("usage tracking failures are logged and never break MCP responses", async () => {
  const failing = {
    prepare() {
      return {
        bind() {
          return {
            async run() {
              throw new Error("d1 down");
            },
          };
        },
      };
    },
  };
  const ctx = createCtx();
  const env = makeEnv({ db: failing, salt: "s" });
  const logged = [];
  const origError = console.error;
  console.error = (...args) => logged.push(args);
  try {
    const res = await handleMcp(
      postRequest({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: { clientInfo: { name: "x", version: "1" } },
      }),
      env,
      ctx,
    );
    await ctx.settle();
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.result.serverInfo.name, "star-signal");
    assert.equal(logged.length, 1);
    assert.match(String(logged[0][0]), /usage tracking failed/);
  } finally {
    console.error = origError;
  }
});

test("worker entrypoint passes execution context to MCP usage tracking", async () => {
  const db = openDb();
  const ctx = createCtx();
  const env = makeEnv({ db, salt: "s" });

  const res = await worker.fetch(
    postRequest(
      {
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: { protocolVersion: "2025-06-18" },
      },
      { path: "/mcp/", ip: "203.0.113.22" },
    ),
    env,
    ctx,
  );
  assert.equal(res.status, 200);
  assert.equal(ctx.pending.length, 1);
  await ctx.settle();

  const rows = db.all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].event, "initialize");
  assert.equal(rows[0].client_name, null);
});
