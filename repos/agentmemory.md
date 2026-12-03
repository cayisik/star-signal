# agentmemory — AI kodlama ajanlarına oturumlar arası kalıcı hafıza kuran yerel bellek sunucusu

**Repo:** https://github.com/rohitg00/agentmemory · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Kodlama ajanları (Claude Code, Cursor, Codex, Gemini CLI, OpenCode, Copilot CLI vb.) her oturumda her şeyi unutur. agentmemory arka planda çalışan yerel bir sunucu olarak ajanın yaptıklarını hook'larla otomatik kaydeder, aranabilir hafızaya sıkıştırır ve sonraki oturumda ilgili bağlamı devreye sokar. Tüm ajanlar MCP/REST üzerinden aynı hafızayı paylaşır; veri yerelde (SQLite + iii engine) durur, harici veritabanı gerekmez. Kurulum: `npx -y @agentmemory/agentmemory@latest` (Node.js 20+).

## Kullanım alanları
- Claude Code, Cursor, Codex, OpenCode gibi ajanlarda oturumlar arası proje bağlamını korumak ("JWT'de neden jose seçtik", "token doğrulaması testlerle kapsanıyor")
- Birden fazla ajanın aynı proje bilgisini paylaşması (tek sunucu, 20+ adaptör)
- Eski Claude Code JSONL transkriptlerini içeri aktarıp geçmişe dönük arama ve session replay yapmak
- Takım içinde ajan hafızasını denetlemek: viewer (port 3113) ile neyin hatırlandığını görme, silme, audit trail
- Kendi uygulamana hafıza katmanı: REST API (3111) ve iii SDK (Python/Rust/Node) ile programatik erişim

## Avantajlar
- Sıfır elle iş: mem0'daki gibi `add()` çağrısı yok; 12 lifecycle hook otomatik yakalar
- Yerel-first ve ücretsiz: harici DB yok; keyless modda BM25, `EMBEDDING_PROVIDER=local` ile cihaz üstü embedding → yıllık ~$0
- Hibrit arama: BM25 + vektör + grafik RRF füzyonu; LongMemEval-S'te R@5 %95.2 (kendi ölçümü, harness repoda tekrarlanabilir)
- Şeffaflık araçları: gerçek zamanlı viewer, session replay, audit kaydı, Obsidian export, kayıt öncesi sır/secret temizleme
- Hafıza yaşam döngüsü: 4 katmanlı konsolidasyon (working→episodic→semantic→procedural), unutma eğrisi (decay), sürüm/üstünlük (supersession)
- Çok aktif gelişim: 3.300+ test, neredeyse günlük commit, aylık sürüm, CI

## Dezavantajlar
- Yüksek issue yükü: 572 açık issue; bir Reddit kullanıcısı 9 issue açıp vazgeçtiğini paylaştı (tek veri noktası, ama bakım sinyali)
- Hızlı hareket + breaking change: v0.9.30'da REST API varsayılan olarak auth istemeye başladı; elle yazılmış curl/istekler kırılır
- Basit bir kütüphane değil: daemon + 4 port + sabitlenmiş iii engine v0.22.1 (başka engine sürümüne bağlanmaz); native Windows'ta WSL2/Docker/manüel kurulum gerekir
- Benchmark tartışması: %95.2 kendi ölçümü; rakip sayıları farklı veri setlerinden. Bağımsız testte düz Markdown wiki, 12 hafıza sistemi arasında en yüksek skoru paylaştı — "hafıza aracı" otomatik net kazanç değil
- Yanlış/bayat hafıza riski: hatalı bir anı silinene kadar her oturumda geri döner; bu yüzden otomatik bağlam enjeksiyonu varsayılan kapalı
- 54 MCP tool + otomatik capture = geniş izin yüzeyi; hassas repolarda neyin yakalandığının denetlenmesi şart

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **30.747** · Fork: **2.751** · Açık issue/PR: **412** · Son push: 2026-12-03 · Son sürüm: **v0.9.34** (2026-11-28)
- Son commit: 14 Ekim 2026 (dün) · Yıldız: ~29.5K · Açık issue: 572 · Son sürüm: v0.9.30 (6 Ekim 2026)
- Değerlendirme: **aktif** — Şubat 2026'da açıldı, 8 ayda ~29.5K yıldız; günlük geliştiriliyor, issue yükü yüksek.

## Best practices
- **Pilot kurulum (hassas olmayan tek repo):** Sunucuyu başlat → `demo` komutuyla recall'ı doğrula → viewer'da (3113) yakalananları bir hafta izle → yanlış anıları sil. Otomatik enjeksiyonu (`AGENTMEMORY_INJECT_CONTEXT`) ancak hafıza güvenilir olunca aç.
- **Ücretsiz anlamsal arama:** Keyless modda arama BM25'e düşer; `~/.agentmemory/.env` dosyasına `EMBEDDING_PROVIDER=local` yazıp restart et. İlk istekte all-MiniLM-L6-v2 modeli iner, sonrası çevrimdışı ve ücretsiz.
- **Claude Code kurulumu:** Sunucuyu ayrı terminalde çalıştır, sonra `/plugin marketplace add rohitg00/agentmemory` + `/plugin install agentmemory`. Plugin yolu 12 hook + 17 skill + MCP'yi otomatik kurar; MCP-standalone yolda hook yolları sürümle kırılır ve `agentmemory connect claude-code --with-hooks` ile düzeltilir.
- **Ajanı hafıza kullanmaya eğitmek:** `npx skills add rohitg00/agentmemory -y` ile 17 native skill'i ajanın dizinine kur; ajan böylece ne zaman remember/recall çağıracağını bilir.
- **Güvenlik ve veri yeri:** v0.9.30+ elle REST çağrılarında `-H "Authorization: Bearer $(cat ~/.agentmemory/secret)"` gerekir. Veriyi `--data-dir` veya `AGENTMEMORY_DATA_DIR` ile repo dışında tut; her restart'ta aynı dizini ver.

## Alternatifler
- **Mem0** — uygulamaya gömülen, olgun bir hafıza API'si istiyorsan (cloud/managed seçenekli)
- **Letta / MemGPT** — hafızayı tam bir ajan runtime'ına gömüp ajanın kendi hafızasını düzenlemesini istiyorsan (yüksek lock-in)
- **claude-mem** — sadece Claude Code için hafif çözüm yeterliyse
- **Zep / Graphiti** — zamansal bilgi grafiği (her olgunun geçerlilik penceresi) öncelikse
- **Düz Markdown (CLAUDE.md / AGENTS.md)** — bağımlılıksız, tam denetlenebilir çözüm istiyorsan; bağımsız testte en yüksek skoru paylaştı
- **Byterover / Honcho / deja-vu** — sırasıyla markdown+LLM hafif hafıza, kullanıcı kimliği odaklı hafıza veya tek binary transcript indeksleme tercih edilirse

## Karar özeti
- ✅ **Kullan:** Birden çok kodlama ajanı kullanıyorsan ve oturumlar arası bağlam kaybı günlük iş akışını yavaşlatıyorsa; yerel-first, denetlenebilir ve maliyetsiz hafıza istiyorsan; viewer/audit ile neyin hatırlandığını kontrol etmeyi önemsiyorsan.
- ❌ **Kullanma:** Ek daemon/port altyapısı istemiyorsan; tek ajan + tek repoda CLAUDE.md yeterliyse; API stabilitesi ve düşük issue sayısı gibi olgunluk sinyalleri arıyorsan; Windows'ta WSL2/Docker olmadan çalışması şartsa.
