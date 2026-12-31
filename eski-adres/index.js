// Eski adres (star-signal.winternai.workers.dev): sayfaları yeni domaine yönlendirir.
// /mcp yönlendirilmez, yeni Worker'a iletilir; eski adresle kurulmuş MCP istemcileri çalışmaya devam eder.
const SITE = "https://starsignal.wintern.dev";

export default {
  fetch(request, env) {
    const { pathname, search } = new URL(request.url);
    if (pathname === "/mcp" || pathname === "/mcp/") return env.SITE.fetch(request);
    return Response.redirect(SITE + pathname + search, 301);
  },
};
