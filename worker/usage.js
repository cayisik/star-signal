// Anonymous MCP usage logging (best-effort; never stores IPs, prompts, queries or arguments).

const TRACKED_EVENTS = new Set(["initialize", "tools/call"]);
const CLIENT_NAME_MAX = 64;
const CLIENT_VERSION_MAX = 32;
const TOOL_MAX = 64;
const VISITOR_HASH_LENGTH = 32;

function cleanText(value, maxLength) {
  if (typeof value !== "string") return null;
  const cleaned = value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
  return cleaned || null;
}

function clientIp(request) {
  const cf = request.headers.get("cf-connecting-ip");
  if (cf && cf.trim()) return cf.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0].trim();
    if (first) return first;
  }
  return null;
}

async function hmacHex(secret, message) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function recordUsage({
  env,
  request,
  event,
  clientName,
  clientVersion,
  tool,
  now = new Date(),
}) {
  if (!env?.MCP_USAGE || typeof env.MCP_USAGE.prepare !== "function") return false;
  const salt = typeof env.MCP_USAGE_SALT === "string" ? env.MCP_USAGE_SALT : "";
  if (!salt) return false;
  if (!TRACKED_EVENTS.has(event)) return false;

  const ip = clientIp(request);
  if (!ip) return false;

  const date = now instanceof Date ? now : new Date(now);
  if (Number.isNaN(date.getTime())) return false;

  const cleanTool = event === "tools/call" ? cleanText(tool, TOOL_MAX) : null;
  if (event === "tools/call" && !cleanTool) return false;

  const day = date.toISOString().slice(0, 10);
  const visitor = (await hmacHex(salt, `${day}|${ip}`)).slice(0, VISITOR_HASH_LENGTH);

  await env.MCP_USAGE.prepare(
    "INSERT INTO mcp_usage (day, created_at, visitor, event, client_name, client_version, tool) VALUES (?, ?, ?, ?, ?, ?, ?)",
  )
    .bind(
      day,
      date.toISOString(),
      visitor,
      event,
      event === "initialize" ? cleanText(clientName, CLIENT_NAME_MAX) : null,
      event === "initialize" ? cleanText(clientVersion, CLIENT_VERSION_MAX) : null,
      cleanTool,
    )
    .run();

  return true;
}
