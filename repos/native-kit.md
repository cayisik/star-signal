# native-kit — macOS'ta sayfaları açıp tıklayan, görünümü denetleyen ve HTML animasyonunu MP4'e çeviren deterministik Rust render motoru (şimdi Dormer adıyla)

**Repo:** https://github.com/danielwh2/dormer · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Dormer (görev listesindeki eski adıyla native-kit; depo yeniden adlandırıldı ve eski bağlantı yeni ada yönleniyor), Mac uygulamaları, betikler ve yapay zekâ ajanlarının web sayfalarını açıp düğmeleri tıklaması, görünümü incelemesi ve ekran görüntüsü alması için Rust ile yazılmış deterministik (aynı girdiyle aynı çıktıyı veren) bir render motorudur. İki yolu vardır: canlı siteler ve giriş akışları için WebKit (Apple'ın tarayıcı motoru) ve güvenilir yerel HTML için elle saat denetimli deneysel Scene motoru. Yerel bir HTML animasyonunu sesiyle birlikte MP4 videosuna da çevirebilir.

## Kullanım alanları
- Hazırlanmış sayfaları denetleme: `dormer check` her genişliği 320-1440 px arasında gezer, kontrolleri taze belgede dener ve hangisinin neden bozulduğunu raporlar
- Sürüm karşılaştırma: `dormer compare ./before ./after` ile iki hazırlanmış sürüm arasındaki görünüm farklarını yakalama
- Etkileşim hata ayıklama: `dormer debug` ile zaman çizgisini geri sarma, kopya üzerinde çatallayıp deneme (time-travel — geçmişe dönüp daldan deneme)
- Yerel animasyonları videoya çevirme: `dormer render index.html demo.mp4 --audio voice.wav`
- Ajan işleri: MCP (Model Context Protocol — ajanların araca bağlanma yolu) üzerinden `preview_check` çağırma ve JSON çıktı okuma
- Mac uygulamasına gömme: Swift ile görünüm açma ya da C/Rust kütüphanesi olarak kullanma, Node/TypeScript oturumu açık tutma

## Avantajlar
- İki motor tek araçta: WebKit canlı site/giriş akışı için varsayılan, Scene ise yerel HTML'de saati durdurup zamanlayıcıyı adım adım ilerletir; aynı sayfada "Waiting"den "Ready"ye geçişi elle gösterebilirsiniz
- Denetim odaklı komutlar: check/compare/debug akışı, kırılan öğeyi ve yeniden üretme yolunu söyler; `--save proof` ile sonraki düzeltmeden sonra kanıtı yeniden oynatabilirsiniz
- Arka planda tıklama: WebKit yolu imleci hareket ettirmeden tıklayıp kaydırır, oturum açık desktop (giriş yapmış masaüstü) üzerinde çalışır
- Ajan dostu yüzey: MCP sunucusu (`dormer mcp`), `--json` çıktısı, Node/Python köprüleri ve uzun araç listesi; betik ve ajanlar aynı motoru çağırabilir
- MIT lisansı, 464 yıldız ve 4 katkıcıyla bu listenin görece olgun depolarından; son commit bugün (27 Aralık)
- Ölçülebilirliği ciddiye alıyor: BENCHMARKS.md Dormer, Chromium ve FFmpeg'in nerede hızlı olduğunu ayrı ayrı gösteriyor

## Dezavantajlar
- Erken alfa: README açıkça "API'ler değişebilir" der; bugün yazdığınız betik yarınki sürümde kırılabilir
- Platform dar: tam SDK Apple silicon Mac + macOS 14+ ister, WebKit yolu giriş yapmış masaüstü ister; Linux yolu deneysel WebKitGTK ile sınırlı (24 araç), check/debug/render ve Swift gömme yalnızca macOS'ta
- Bağımlılık listesi kalabalık: Blood 0.0.19, Command Line Tools, Rust/Cargo; tam doğrulama için Swift 5.9+, Python 3.9+, Node.js 24 ve FFmpeg gerekir, Linux'ta bubblewrap ve X/Wayland ekranı şart
- Sürüm yok: 23 Aralık'ta açıldı, 27 Aralık itibarıyla GitHub release'i (hazır paket) yok, kurulum `make` ile kaynaktan derlemek demek
- Scene yalnızca güvenilir yerel HTML'in altkümesini destekler; canlı siteler, karmaşık tarayıcı API'leri ve belirsiz CSS Scene'de çalışmayabilir
- İsim değişikliği kafa karıştırır: eski native-kit bağlantısı Dormer'a yönleniyor ama dokümanda eski adla gelen betikler güncelleme ister; 0 açık issue, soruların nereye gideceği henüz kanıtlanmamış

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **464** · Fork: **23** · Açık issue: **0** · Son commit: [2026-12-27](https://github.com/danielwh2/dormer/commit/80eaf578e307ba855b63df783806b451e48680c3) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/danielwh2/dormer)
- Değerlendirme (2026-12-27): **aktif** — 23 Aralık'ta açıldı, son commit ve push 27 Aralık’ta; ama erken alfa ve henüz hiç sürüm (release) yayımlanmamış olması olgunluk sınırını gösteriyor.

## Best practices
- **Senaryo:** Yeni bir sitenin her genişlikte bozulup bozulmadığını görme → **Nasıl kullanılır:** Hazırlanmış klasörde `dormer check ./dist` çalıştırın (320-1440 px tarar); kırılma bulursanız düzeltmeden önce `--save proof` ile kanıtı kaydedin
- **Senaryo:** Düzeltmenin gerçekten işlediğini kanıtlamak → **Nasıl kullanılır:** Aynı sayfayı `dormer debug ./dist --replay proof/report.json` ile yeniden oynatın; `timeline` ve `back` ile adım adım geri gidin, çatallayıp (fork) dalda deneyin
- **Senaryo:** Animasyonun belirli anında ne göründüğünü görme → **Nasıl kullanılır:** Scene motoruyla saati elle durdurun, `clock_step` ile 50 ms ilerletin; sayfanın başlığının/zamanlayıcısının doğru anda değiştiğini kanıtlayın
- **Senaryo:** Ajanlara sayfa işi delege etme → **Nasıl kullanılır:** `build/dormer mcp` ile MCP sunucusunu bağlayın, ajandan `preview_check` çağırın; JSON çıktıyı betikle okuyun, ekran görüntüsüne elle bakmayın
- **Senaryo:** İki sürümün farkını görme → **Nasıl kullanılır:** `dormer compare ./before ./after --save differences` çalıştırın; değişen düzenleri görüntülü kanıtla saklayın, göz kararı karşılaştırmayı bırakın

## Alternatifler
- **Playwright** — olgun, çok platformlu ve tarayıcı testi standardı istiyorsan; kurulumu ağır ama sürüm disiplini ve topluluğu Dormer'dan ileride, elle saat denetimi yoktur
- **Puppeteer / Chromium headless** — Node ekosisteminde hazır sayfa açma ve ekran görüntüsü yeterliyse; başına Chromium indirir, Dormer'ın WebKit/Scene ayrımı ve check komutu yoktur
- **Tauri / WKWebView** — Mac uygulamasına WebKit görünümü gömmek asıl işinse; Dormer'ın denetim ve video komutları yoktur, işiniz yalnızca görünüm açmaksa fazlasını almazsınız
- **FFmpeg + Chromium ekran kaydı** — HTML'i MP4'e çevirmek tek amaçsa; Dormer'ın sesli render'ı ve zaman denetimi yoktur ama herkesin bildiği bir zincirdir

## Karar özeti
- ✅ **Kullan:** Apple silicon Mac'te hazırlanmış siteni her genişlikte otomatik denetlemek, kırılmaları kanıtıyla geri oynatmak ve ajanlara MCP üzerinden aynı motoru kullandırmak istiyorsan; erken alfa riskini kabul ediyorsan.
- ❌ **Kullanma:** Hazır sürüm (release) paketi ve sabit API bekliyorsan; Windows ya da tam Linux desteği şartsa; güvenilir olmayan canlı sayfaları Scene motorunda açacaksan; ya da derleme bağımlılıklarıyla uğraşmak istemiyorsan.
