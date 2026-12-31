import assert from "node:assert/strict";
import test from "node:test";
import worker from "../eski-adres/index.js";

const OLD = "https://star-signal.winternai.workers.dev";

test("eski adres sayfayı yol ve sorguyla yeni domaine yönlendirir", async () => {
  const res = await worker.fetch(new Request(`${OLD}/en/repos/goose/?a=1`), {});
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://starsignal.wintern.dev/en/repos/goose/?a=1");
});

test("eski adresin dışına yönlendirme yapılamaz", async () => {
  const res = await worker.fetch(new Request(`${OLD}//evil.example/x`), {});
  assert.equal(new URL(res.headers.get("location")).host, "starsignal.wintern.dev");
});

test("eski /mcp yönlendirilmez, yeni Worker'a iletilir", async () => {
  for (const path of ["/mcp", "/mcp/"]) {
    const request = new Request(OLD + path, { method: "POST", body: "{}" });
    let seen;
    const res = await worker.fetch(request, { SITE: { fetch: (r) => ((seen = r), new Response("ok")) } });
    assert.equal(seen, request);
    assert.equal(res.status, 200);
  }
});
