# anatomy — Bir fikri "çalışan bir makine" olarak çizen agent skill'i (izometrik, interaktif, baskıya hazır)

**Repo:** https://github.com/wheresryan22/anatomy · **Dil:** JavaScript (+ TypeScript, CSS) · **Lisans:** MIT

## Ne işe yarar?
Agent skill'i (Claude Code, Antigravity, OpenCode, Codex, MiniMax Code): tek satırlık bir fikir verirsin, agent o fikrin çalışma prensibi olan fiziksel bir makine icat eder ve onu interaktif izometrik SVG olarak çizer — parçaları sürükleyip basabildiğin, okuma ekranı canlı bir "masa üstü cihazı". Örnek: "LRU cache nasıl boşaltır?" → kilit; "token bucket nasıl çalışır?" → vanalı depo. WebGL shader'ları (ateş, su, ışık), beta 3D dönüş ve artık A4/Letter PDF çıktısı var. Çıktı yerelde, sıfır npm bağımlılığıyla üretilir.

## Kullanım alanları
- Dokümantasyon/blog/landing page için açıklayıcı figür (Mermaid'in düz kaldığı yerlerde).
- Eğitim/sunum materyali; yeni: poster, teknik çizim ve iki sayfalık anlatım olarak A4/Letter PDF.
- Teknik kavramları fiziksel metaforla anlatma (DNS, mutex, connection pool, TCP handshake...).
- React/Next.js siteleri için interaktif açıklayıcı bileşenler.
- WebGL/shader görselleştirmeleri (ateş, duman, su, kostik, lamba ışığı).
- "Ürün nasıl çalışır" tarzı pazarlama görselleri ve topluluk galerisine figür yayınlama.

## Avantajlar
- **Özgün ve tutarlı çıktı:** kutular+oklar değil, tanınabilir makineler; stil modele değil skill'in craft kurallarına bağlı.
- **Sağlam mühendislik:** sıfır npm bağımlılığı (yalnız Node built-in); geometri audit'i (`--audit` — hiçbir boru bir şeyin içinden geçmez, her uç bir yuvaya oturur), ekran görüntüsü/çizgi ucu kontrolleri, 3D orbit audit'i; CI var.
- **Çoklu çıktı:** standalone HTML, tek `.svg`, React/Next bileşeni; açık/koyu tema; 5 tema + token ile renk override.
- **Yeni baskı hattı:** `scripts/print.mjs` ile poster / teknik çizim / detaylı anlatım formatlarında vektörel PDF; figürün parça listesi ve sayılarıyla.
- **Geniş vaka kütüphanesi:** `examples/` altında 9 figür (dial-indicator ~300 satır, arcade-cabinet ~240 katı, raptor-engine 11 montaj); topluluk galerisi (`anatomy-community`, 90 yıldız) ve `publish.mjs` ile PR gönderme.
- **Agent kapsaması:** Claude Code, Antigravity, OpenCode, Codex, MiniMax Code; `npx skills add` veya git clone; MIT.

## Dezavantajlar
- **Bakım durdu (en önemli risk):** son commit **18 Ekim 2026**; 18 gündür kod yok. 56 açık PR (en eskisi 13 Ekim), 15 açık issue, v1.1.0'dan (12 Ekim) beri sürüm yok; değişiklikler CHANGELOG'da "Unreleased" olarak birikmiş.
- **Yavaş ve token pahalısı:** skill bilinçli olarak yavaş; Raptor derlemesi dakikalar, 30 parçalı 3D orbit audit 15–20 dk, tam figür uzun bir oturum. README'den 30–90 dk süre tahmini kaldırıldı çünkü gerçeği yansıtmıyordu (#41).
- **3D beta:** 380 parçalı stres testi 1440px'te ~20 fps, kısıtlı mobil profilde 13–15 fps; üretim figüründe henüz kanıtlanmadı.
- **Grafik kütüphanesi değil:** eksen/seri/veri grafiği yok; insan, yüz, harita çizmiyor. Mekanizması olmayan soyut fikirler zayıf çıkıyor.
- **Kurulum sürtünmesi:** skill Node 20.10+, `npx skills` CLI 22.20+, headless Chrome ve (React çıktısı için) React 18+ istiyor; Codex sandbox'ı Chrome'u engellerse kontroller başarısız oluyor.
- **Güçlü model şart:** topluluk denemelerinde zayıf/yerel modelle gerçek figür çıkmadı; skill modeli kurtarmıyor.
- **Sayılar doğrulanmalı:** figürün okuma ekranı modelin yazdığı küçük modele dayanır; müşteri önüne koymadan önce kontrol et.
- **Kurulum boyutu:** örneklerle birlikte ~10 MB; issue tracker'da kalite gürültüsü de var (#141 gibi "AI iş değeri raporu" başlıkları).

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **30.259** · Fork: **2.581** · Açık issue/PR: **72** · Son push: 2026-10-18 · Son sürüm: **v1.1.0** (2026-10-12)
- Son commit: **18 Ekim 2026** · Yıldız: **24.998** · Fork: 2.081 · Açık issue: **15** (71 sayısı PR'lar dahil) · Açık PR: **56**
- Son sürüm: **v1.1.0 (12 Ekim 2026)**, toplam 2 · 153 commit · 13 katkıcı · 8 Ekim 2026'da oluşturuldu · ~12,8 MB
- Değerlendirme: **launch sonrası durgunlaşmış** — ilk 10 günde 153 commit ve 25 bin yıldız, son 18 günde commit yok; PR/issue birikiyor, sürüm çıkmıyor. Yeni özellikler (yazdırma, Antigravity/MiniMax) yalnızca main'de, etiketsiz.

## Best practices
- **Senaryo:** Blog/docs için figür → **Nasıl kullanılır:** `/anatomy "<fikir> + gerçek sayılar"` (TTL 60s, 10 bağlantı) + nerede yaşayacağını (standalone HTML / .svg / React) ve temayı söyle; "fikri söyle, çizimi değil" — makineyi skill icat etsin.
- **Senaryo:** Baskı/sunum → **Nasıl kullanılır:** Figürü ürettikten sonra "printable version" iste veya `node scripts/print.mjs examples/raptor-engine/sheet.mjs --format all`; poster/teknik çizim/detaylı üç formatı ayrı ayrı kontrol et (taşan pinler hairline leader ile açılır, sayfa sınırını aşarsa script hata verir).
- **Senaryo:** Üretime hazır figür → **Nasıl kullanılır:** İlk çıktıyı oynat, "neresi ters geliyor" diye geri bildirim ver; okuma ekranındaki sayıları doğrula; `--audit` ve `capture.mjs`/`lines.mjs` çıktılarına baktır; güçlü frontier model ve token bütçesi ayır.
- **Senaryo:** Tutarlı görsel dil → **Nasıl kullanılır:** 5 temadan birini seç, `tokens` ile renkleri override et; set boyunca aynı temayı koru — stil skill'den geldiği için tutarlı çıkar.
- **Senaryo:** Topluluk/galeri → **Nasıl kullanılır:** En yakın örneği `examples/` içinden aç; iyi figürü "publish this figure to the Anatomy community gallery" ile PR olarak gönder (araç süre ve token kaydını da ekler).
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `npx skills add wheresryan22/anatomy -g -a claude-code` (veya `-a antigravity|opencode|codex|minimax-code`); sürüm çıkmadığı için `main`i sabitle veya commit SHA'sına pinle.

## Alternatifler
- **Mermaid / D2 / PlantUML** — hızlı, standart, dokümana gömülü diyagramlar; yapı şeması istiyorsan.
- **Excalidraw / Figma (elle çizim)** — tam kontrol ve marka uyumu; üretim yavaş ve tekrar edilemez.
- **Agent'a düz "izometrik çizim" istetmek** — dakikalar içinde grafik-benzeri çıktı; craft tutarlılığı gerekmiyorsa yeterli.
- **Diğer diyagram skill'leri** — farklı görsel diller; makineli anlatım istemiyorsan.
- **anime.js / GSAP + SVG** — kendi interaktif figürünü kodla kurmak istiyorsan; kontrol sende, süre maliyeti de.

## Karar özeti
- ✅ **Kullan:** Claude Code (veya Antigravity/OpenCode/Codex/MiniMax Code) kullanıyor, düzenli sistem anlatıyor ve "bir tane çarpıcı figür" istiyorsan; baskı/PDF veya tutarlı görsel dil önemliyse; süre ve token maliyetini göze alabiliyorsan; figürü kendi reponda tutacaksan.
- ❌ **Kullanma:** Hızlı ve ucuz çıktı gerekiyorsa; grafik/veri görselleştirmesi ya da insan/harita çizimi bekliyorsan; zayıf/yerel model kullanıyorsan; 3D'yi bugün üretime koyacaksan; bakım garantisi ve düzenli sürüm arıyorsan (18 gündür commit yok, 56 PR birikmiş).
- ↻ **2026-12-03 kontrolü:** durgunluk derinleşti: 18 Ekim'den beri commit yok (46 gün), sürüm hâlâ v1.1.0; yıldız 24.998 → **30.259**, 72 açık issue/PR. Değerlendirme geçerli.
