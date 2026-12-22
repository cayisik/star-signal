# context-mode — araç çıktısını bağlam penceresine sokmadan yerelde işleyen, ajanlar arası bağlam tasarrufu eklentisi

**Repo:** https://github.com/mksglu/context-mode · **Dil:** JavaScript/TypeScript · **Lisans:** Elastic License 2.0 (ELv2, kaynak açık ama OSI "açık kaynak" değil)

## Ne işe yarar?
Context Mode, kodlama ajanının okuduğu dosyaları, çalıştırdığı komutları ve çektiği sayfaları doğrudan sohbet bağlamına (modelin gördüğü metne) doldurmak yerine işi yerelde bir kum havuzunda (sandbox, çıktı bağlama girmeyen kontrollü çalıştırma alanı) yapar, tam çıktıyı makinedeki SQLite veritabanında (yerel arama için veritabanı) saklar ve ajana yalnızca istediği küçük kısmı verir. Hook'lar (araç öncesi/sonrası çalışan kancalar) büyük bir `Read`, `WebFetch` veya `curl` çıktısını yakalayıp ajana tam `ctx_*` çağrısını söyler; MCP sunucusu (Model Context Protocol, ajan–araç köprüsü) bu çağrıyı çalıştırır. Sıkıştırmada (compaction, uzun sohbetin özetlenip kısaltılması) 2 KB'lık bir durum bloğu saklanır, ajan `ctx_resume` ile kaldığı yerden döner. Eklenti ücretsiz ve yereldir; aynı isimdeki ücretli Context Mode Gateway ayrı, barındırılan (hosted) bir servistir.

## Kullanım alanları
- Uzun hata ayıklama oturumları: test çıktıları, loglar, `git log`, lint/CI sonuçları bağlama sığmadan önce işlenip nedeni döndürülür
- Büyük web/API verisi: 200 KB'lık doküman sayfası, 5.000 kayıtlı JSON, GitHub issue/PR listeleri ve tarayıcı anlık görüntüleri dizine alınıp anahtar kelimeyle aranır
- Sıkıştırmaysa kaldığı yerden devam: saatler süren işte bağlam özetlenince tam çıktı kaybolmaz, `ctx_resume` + `ctx_search` ile geri çağrılır
- 11 ajanda aynı disiplin: Claude Code, Codex, Gemini CLI, Qwen Code, Pi, OMP, OpenCode, Copilot CLI, Kiro, VS Code ve ZCode'da aynı `ctx_execute`, `ctx_batch`, `ctx_index`, `ctx_search`, `ctx_resume`, `ctx_stats`, `ctx_doctor`, `ctx_upgrade`, `ctx_purge` araçları
- Maliyet takibi: `ctx_stats` ile oturumda ne kadar çıktının bağlam dışında kaldığını görmek

## Avantajlar
- **Ölçülmüş iddia, tekrar üretilebilir:** 10 KB üzeri 36 bench satırında (her biri 5 koşunun medyanı, macOS arm64, 2026-11-01) bağlama ulaşan baytta medyan %99,4 tasarruf; kum havuzu %99,5, hook yönlendirmesi %99,8, dışsallaştırma %98,3, toplu çalıştırma %93,1, arama %77,2. `bench/run.mjs` çevrimdışı çalışır, her satırın girdisi ve SHA-256'sı kayıtlı. Token sayısı bayt/4 tahmini — gerçek tokenizer (metni token'a bölen sayaç) kullanılmıyor.
- **Yerel ve telemetrisiz:** her proje için `~/.context-mode` altında bir `context.db`; dört ağ çağrısı README'de listeli ve kaynakta `D-PRIVACY-NET-1` guard testi tarıyor. Kurulumdan sonra çevrimdışı çalışır.
- **Sıkıştırma sürekliliği:** 442.893 B'lık 40 çıktılı oturum + bir sıkıştırma senaryosunda `ctx_resume` bloğu 2.019 B; 666.796 B'lık log 3.380 B ile döndü, tam metin dizinde kaldı. Tam kelime aramasında Porter kök + trigram (3 harfli alt diziler) tabloları BM25 + Reciprocal Rank Fusion (sıralama birleştirme) ile aranır.
- **Çok ajanlı kurulum ve tamir:** her ajanın kendi kurulum komutu var; evrensel yol `npm i -g context-mode` + `context-mode setup`. Setup eski yapılandırmayı yedekler, yarım kalırsa geri yükler. `/ctx-doctor` her kontrol için PASS veya düzeltme komutu basar.
- **Benimsenme ve tempo:** 43.484 yıldız, 2.867 fork, 1,3M npm indirmesi (README, 2026-12-21); Hacker News ana sayfası 2026-02-28 (570+ puan). Son sürüm v2.2.23 bugün yayımlandı, son commitler bugün.

## Dezavantajlar
- **"Sandbox" izolasyon değildir:** README açıkça söylüyor — `ctx_execute` kodu senin kullanıcın olarak, dosya/ağ/ortam erişimiyle çalışır (yalnızca `NODE_OPTIONS` gibi preload değişkenleri çıkarılır). Ajanın izin istemlerini kapatmak güvenlik duvarı yerine geçmez; yanlış kurgulanmış bir script, hatalı cevabı ucuzca ve sessizce döndürür.
- **Küçük işlerde ters tepebilir:** 10 KB altı çıktılar manşet hesabına dahil değil; bağımsız incelemelerde (Aralık 2026) Pi'de tur başına ~15K ek token yükü, küçük görevlerde ~1.000 ekstra token/oturum ve git geçmişi/yerleştirme görevlerinde 2–3 kat API çağrısı raporlandı. Ajan `grep`/kısa scriptle zaten daraltıyorsa kazanç küçük.
- **ELv2 lisansı:** işte ücretsiz kullanılabilir ama yazılımı başkalarına barındırılan/yönetilen hizmet olarak sunamazsın, lisans anahtarı işlevlerini kaldıramazsın, bildirimleri silemezsin. MIT/Apache değil; şirket politikasıyla çakışabilir. Ücretli Gateway ile ücretsiz eklenti aynı markada — satın alma niyeti olmadan kurulumda karıştırılması kolay.
- **Tek geliştirici ağırlıklı:** 4.189 commit ana geliştiricide, sonraki insan katkıcı 36 committe. 11 ajan adaptörü, hook biçimleri ve sürüm senkronu (hızlı releaselar) bakım riskini büyütüyor; otobüs faktörü düşük.
- **Node ≥24.15.0 şartı:** projeye sabitlenmiş eski Node, hook'ları durdurup yalnızca `ctx_doctor` bırakabiliyor (#1414). Windows'da geçmişte takılma/orphan süreç ve iptal edilemeyen arka plan işi sorunları raporlandı; bugün de sınırsız çıktı toplama, proxy `%` hatası, SSRF ve journal yazıcısı zaman aşımı başlıkları açık issue'larda (#1611 ve çevresi, 2026-12-21).
- **Sözcüksel arama, anlamsal değil:** FTS5 kelime eşleştirir, anlam değil. Sorguyu `grep` gibi yazmak gerekir; yanlış kelime seçimi gürültülü veya eksik sonuç verir. Ayrıca her ajana hook+MCP+skill kurmak, ajan tuhaflaştığında debug edilecek bir parça daha demek.

## Repo sağlığı
- **Canlı (2026-12-22):** Yıldız: **43.747** · Fork: **2.880** · Açık issue/PR: **42** · Son commit: **2026-12-22** · Son sürüm: **v2.2.23** (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme: **aktif** — Son commit 2026-12-22 (bugün), son sürüm v2.2.23 (2026-12-21, 1 gün önce); 43.747 yıldızla hızlı sürüm temposu sürüyor.
## Best practices
- **Senaryo:** Büyük log/test çıktısı ayıklamak → **Nasıl kullanılır:** Ajanın tam çıktıyı okumasına izin verme; `ctx_execute` ile sayma/filtreleme scripti yazdır (ör. "authentication failure say, en çok gelen 3 hostu ver"), dönen kısa cevabı `ctx_search` ile doğrula. İlk işin sonunda `/ctx-stats` (OpenCode'da "Call ctx_stats and show me the report") ile tasarrufu kendin ölç; 10 KB altı satırların manşete dahil olmadığını unutma.
- **Senaryo:** Doküman/API/büyük dosya araştırması → **Nasıl kullanılır:** WebFetch ve büyük `Read` hook tarafından kum havuzuna gönderilir; gerekirse `ctx_index` ile sayfayı/dosyayı dizine alıp `ctx_search` sorgularını grep mantığıyla (tam ifade, alan adı) yaz. Arama sonucu gürültülüyse sorguyu daralt, tüm çıktıyı bağlama geri dökme.
- **Senaryo:** Kurulum ve sağlık kontrolü → **Nasıl kullanılır:** `npm i -g context-mode` (Node ≥24.15.0) + `context-mode setup --agents <ajan>` (ör. OpenCode'da `opencode plugin add context-mode` sonrası doctor ile doğrula), ajanı yeniden başlat, `/ctx-doctor` çıktısında PASS görmeden tamam sayma. Kod güncellemeleri ajana göre değişir; `ctx_upgrade` sonrası her seferinde hook güvenini yenile (Codex bunu özellikle soruyor).
- **Senaryo:** Uzun oturum ve sıkıştırma sonrası dönüş → **Nasıl kullanılır:** Sıkıştırmadan sonraki ilk adımda `ctx_resume` çağır, sonra gereken detayı `ctx_search` ile getir. Oturumu bölen uzun işlerde (Jest→Vitest geçişi gibi) planı baştan yazdırıp dizine aldır; "dün ne kaldı" sorusunu özet yerine arama ile yanıtlat.
- **Senaryo:** Gizlilik ve temizlik → **Nasıl kullanılır:** Hassas projelerde `ctx_execute` izin istemlerini açık tut, gereksiz kimlik bilgilerini ortama verme (kum havuzu sırları silmez). İş bitince `ctx_purge` ile oturum/kaynak/proje dizinini sil; `~/.context-mode` klasörünü bilinçli yönet, Gateway'i (ücretli, istekler sunucusundan geçen) yalnız açıkça istersen kur.

## Alternatifler
- **claude-mem / agentmemory** — oturumlar arası kalıcı hafıza; Context Mode'un sıkıştırma kurtarması daha dar, kum havuzu tasarrufu yok.
- **Serena** — LSP tabanlı anlamsal kod gezintisi; Context Mode araç çıktısı yönlendirme katmanıdır, kod semantiği çözmez.
- **Context7** — güncel kütüphane dokümanı; Context Mode genel oturum altyapısıdır, doküman tazelemez.
- **Repomix** — repoyu tek modele hazır pakete çevirir; canlı oturumda değişen çıktıyı yönetmez.
- **Caveman / çıktı kısaltma stilleri** — yalnızca yanıt biçimini kısaltır, çalıştırmayı kum havuzuna almaz; takımın gerçek ihtiyacı üslupsa yeterli, bağlam şişmesi log/API ise yetersiz.
- **Ham grep/curl + disiplinli alt ajanlar + AGENTS.md** — sıfır bağımlılık; kısa ve kod ağırlıklı oturumlarda Context Mode'un sabit yükü kazancı yiyebilir.

## Karar özeti
- ✅ **Kullan:** Uzun, çıktı-ağır oturumların (test, log, tarayıcı, büyük JSON/API) bağlamı şişirdiği ve sıkıştırmaya çarptığı macOS/Linux iş akışlarında; bir projede kurup `/ctx-stats` ile gerçek tasarrufu gördükten sonra yaygınlaştır.
- ❌ **Kullanma:** Kısa, kod-only oturumlarda, Windows'ta iptal/takılma toleransı yoksa, ELv2'yi lisans politikayla çeliştiği için, ya da kum havuzunu gerçek güvenlik sınırı sanacaksan; Node 24.15.0 altına sabitlenmiş projede sürümü yükseltmeden.
