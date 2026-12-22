import { handleMcp } from "./mcp.js";

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === "/mcp" || pathname === "/mcp/") {
      return handleMcp(request, env, ctx);
    }
    return env.ASSETS.fetch(request);
  },
};
