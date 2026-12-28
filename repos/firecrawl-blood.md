# firecrawl-blood — Firecrawl Local'in scrape/crawl/map/serve komutlarının Blood dilinde yeniden yazımı olan 3 MB'lık deneysel yerel kazıyıcı

**Repo:** https://github.com/kllymx/firecrawl-blood · **Dil:** Blood (.blood) + Python (benchmark scriptleri) · **Lisans:** AGPL-3.0

## Ne işe yarar?
Resmi (Rust) Firecrawl Local'daki dört komutu — `scrape`, `crawl`, `map`, `serve` — Blood programlama diliyle baştan yazan kişisel bir deney. Çıktı, `fcb` adlı yaklaşık 3 MB tek bir binary: sayfayı çekip HTML'i Markdown'a çeviriyor, siteyi sınırlı derinlikte tarıyor, link haritası çıkarıyor ve `127.0.0.1` üzerinde Firecrawl API'siyle uyumlu `/v2/scrape` sunucusu açıyor. Temizlik kuralları ve dosya düzeni resmi Local'den port edildi; JavaScript render, PDF ve search yok. Windows ve Intel Mac binary'si yok.

## Kullanım alanları
- **Doküman arşivi:** Statik bir doküman sitesini `crawl --out` ile sayfa sayfa Markdown dosyalarına dökmek.
- **Yerel scrape API:** Ajanlara/SDK'ya `serve --port 3002` üzerinden kredi harcamadan okuma kapısı açmak (Python SDK: `api_key="fc-local"`).
- **Site envanteri:** `map` ile sayfa listesini çıkarıp tarama kapsamını planlamak.
- **Tek sayfa hızlı okuma:** `scrape <url> --markdown` ile tek sayfayı anında Markdown almak.
- **Benchmark tekrarı:** `bench/` altındaki script ve ham sonuçlarla yazarın hız iddialarını kendi makinesinde sınamak.
- **Dil deneyi:** Pre-alpha Blood dilini gerçek bir iş yükü (fetch, HTML ayrıştırma, HTTP sunucu) üzerinde görmek.

## Avantajlar
- **Kaydedilmiş sayfada hız:** 1.478 sayfalık doküman crawl'ında medyan süre 0,26 sn (Rust Local 2,84 sn); scrape API bellekteki sayfalarda 10.993 sayfa/sn (64 in-flight istek, Local 980). Farklar `bench/results/` altında ham JSON ile repoda.
- **Tek küçük binary:** Yaklaşık 3 MB; release'ten indirilip `SHA256SUMS` ile doğrulanıyor, derleyici veya API key gerekmiyor.
- **SDK uyumu:** `/v2/scrape` (ve `/v1/scrape`) uçları, resmi flag adları (`--limit`, `--max-depth`, `--entire-domain`) ve Local'le aynı `--out` dosya isimleri.
- **Dürüst dokümantasyon:** README canlı webde farkın kapandığını kendisi yazıyor (100 canlı sayfada Rust Local 1,34 sn, fcb 1,38 sn); ödünler GUIDE'ın Limits bölümünde tek tek listeli.
- **Saklama ayrıntıları belgeli:** DNS çözümünden sonra metadata/link-local adresleri reddediliyor, `serve` yalnız `127.0.0.1` dinliyor, `--public-only` ve `FIRECRAWL_CLOUD=off` anahtarları var.
- **Test ve tekrarlanabilir bench:** 17 Blood testi (`blood test`), macOS M5 Max ve Linux VM sonuçları repoda.

## Dezavantajlar
- **Bir günlük deney:** Tek commit, tek katkıcı, 28 yıldız; yazar Firecrawl'da FDE ama proje kendi dediği gibi "kişisel deney, resmi sürüm değil". Resmi yol hâlâ Rust Local.
- **Pre-alpha dil:** Blood haftalık değişiyor, paket registry'si yok, TLS yığını denetlenmemiş. TLS 1.3-only, katı HTTP/1.1 parser, IPv4-only — TLS 1.2 siteleri yerelde başarısız.
- **Render yok:** JavaScript render, yerel PDF/Office ve search yok; JS-ağır sayfada eksik Markdown sessizce dönebilir.
- **Basit HTML çevirici:** WHATWG ağaç kurucu yerine akışlı tag tarayıcı; biraz daha boilerplate bırakıyor, bazı entity'leri çözmüyor. Bugün 3 açık bug: UTF-8 dışı sayfada charset mojibake'i, content-negotiating sitelerde (react.dev) Accept kaynaklı 404, `*.github.io` gibi çok seviyeli suffix altında ilgisiz host'ların birleştirilmesi.
- **Cloud fallback varsayılan açık:** `scrape`/`serve` başarısız sayfayı Firecrawl Cloud'a tam URL ile (query dahil) gönderebilir. Kapatılmazsa gizlilik sürprizi.
- **Dar platform:** Windows ve Intel Mac yok; Linux'ta glibc 2.34+ ve Haswell+ (x86-64-v3) şart. macOS binary'si ad-hoc imzalı, notarize değil.
- **CA listesi gömülü:** Mozilla listesi 3 Ara 2026 hâliyle `roots.blood` içine derlenmiş; macOS Keychain atlanıyor. Listede olmayan CA sorun çıkarabilir, Keychain'de güvensiz işaretli bir CA Mozilla'da varsa güvenilir sayılır.
- **AGPL-3.0 copyleft:** Ağ üzerinden kullanım dahil koşullara tabi; kapalı ürüne sessizce gömülemez.

## Repo sağlığı
- **Veri tarihi 2026-12-24:** Yıldız: **28** · Fork: **0** · Açık issue/PR: **3** · Son commit: **2026-12-23** · Son sürüm: **v0.3.0** (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır
- Değerlendirme (2026-12-24): **yeni ve deneysel** — tek commit ve tek release aynı gün; bakım sürekliliği henüz yok.

## Best practices
- **Senaryo:** Statik doküman arşivi → **Nasıl kullanılır:** Önce `export FIRECRAWL_CLOUD=off` yap, sonra `crawl <url> --limit 100 --out docs` çalıştır. Çıktıda birkaç sayfanın Markdown gövdesini elle kontrol et; JS render olmadığı için eksik sayfa sessiz gelebilir.
- **Senaryo:** Ajan/SDK entegrasyonu → **Nasıl kullanılır:** `serve --port 3002` açıp Python SDK'da `Firecrawl(api_key="fc-local", api_url="http://127.0.0.1:3002")` kullan. `--allow-private` kapalı kalsın ve sunucuyu localhost dışına açma (istemci kimlik doğrulama yok).
- **Senaryo:** Gizlilik hassas URL'ler → **Nasıl kullanılır:** CLI/server başlamadan `FIRECRAWL_CLOUD=off` set et; imzalı link, kimlik bilgisi veya özel veri içeren URL verme, çünkü varsayılan fallback tam URL'yi Cloud'a gönderir.
- **Senaryo:** JS/PDF ağırlıklı sayfalar → **Nasıl kullanılır:** Yerelde deneme; sonuç eksikse retry'nin Cloud kredisi harcayacağını bilerek ya cloud fallback'a bırak ya resmi Local/Cloud'a geç. `success: true` tek başına yeterli sayma, gövdeyi denetle.
- **Senaryo:** Güvenli kurulum → **Nasıl kullanılır:** Binary'i çalıştırmadan önce `SHA256SUMS` ile doğrula. macOS'ta ad-hoc imza engel çıkarırsa kaynaktan derle (Clang 16+; Blood installer script'ini önce indirip incele).

## Alternatifler
- **Resmi Firecrawl Local (Rust)** — desteklenen sürüm: JS render, PDF ve search var; asıl iş için doğru seçim bu.
- **Firecrawl Cloud** — bot korumalı veya zor sayfalar ve yönetilen ölçek için; kredi maliyeti var.
- **`scrapling`** (arşivde) — Python tarafında JS-ağır ve uyarlanabilir kazıma gerekiyorsa.
- **`playwright-cli` / `playwright-mcp`** (arşivde) — gerçek tarayıcı gerektiren, etkileşimli sayfalar için.
- **`Agent-Reach`** (arşivde) — kazıyıcı kurmadan arama+okuma yedeği olarak.

## Karar özeti
- ✅ **Kullan:** Blood dilini merak ediyorsan, statik sayfalarda hız/benchmark deneyi yapmak istiyorsan ya da resmi Local'e hafif bir alternatif denemek istiyorsan (`FIRECRAWL_CLOUD=off` ile).
- ❌ **Kullanma:** Üretim kazıması yapacaksan; JS render veya PDF gerekiyorsa; Windows/Intel Mac kullanıyorsan; denetlenmemiş TLS riski alamıyorsan; AGPL koşullarının uymadığı bir ürüne gömeceksen.
