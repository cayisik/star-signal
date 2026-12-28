# iosmux — Linux'tan Apple uygulaması derleyip simülatörde koşturan, kodlama ajanlarına MCP ile tek kapı açan MIT Rust alet çantası

**Repo:** https://github.com/minpeter/iosmux · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
iosmux, Linux makinesinden (varsa uzaktaki Mac ile) Apple uygulamalarını derlemek, koşturmak, incelemek ve yayımlamak için tek bir MIT Rust binary'sidir ve MCP (Model Context Protocol — ajanların araç çağırmasını sağlayan standart) sunucusudur. VM'siz Linux simülatörü (x86sim), şeffaf uzak `xcodebuild`, USB/Tailscale fiziksel iPhone, ARM64 vphone ve görsel QA (kalite denetimi) şeritlerini tek `IosDriver` arayüzü arkasında birleştirir. Kodlama ajanları 15 araçlık varsayılan profille derleyip çalıştırabilir, dokunabilir, ekran görüntüsü alıp akış koştururken; TTL kira/kilit (lease/lock) korumaları paralel ajanların ve OOM (bellek taşması) çök­melerinin önüne geçer.

## Kullanım alanları
- Tek komutla geliştirme döngüsü: `iosmux dev ./MyApp --wait-secs 60` — Linux'tan derle, kirala, dağıt, canlı AX (erişilebilirlik ağacı) ve ekran görüntüsü al
- Ajanlara MCP kapısı: Claude Code/Cursor/Codex'e stdio ya da HTTP MCP sunucusu (15-agent / 49-tam profil), web Mission Control paneli
- Paralel ajan filosu: FIFO bekleme kuyruklu TTL kiralar, 2 aşamalı host kilidi, RAM/disk payı kapılarıyla makineyi kilitlemeden çok ajan
- Otomatik görsel QA: `iosmux-qa` ile popup/header denetimi, HIG/WCAG karşıtlık denetimi, Figma görsel farkı, soğuk açılış profilleme
- Kırık akış küçültme: `iosmux shrink` Zeller ddmin ile çok adımlı TOML/JSON UI akışını 1-minimal tekrar üretilebilir örneğe indirir
- İşaretle ve gönder: `.app`→`.ipa` paketleme, `zsign`/`codesign` ile yeniden imzalama, USB/TestFlight dağıtımı (`ship`, varsayılanı güvenli kuru koşu)

## Avantajlar
- Tek binary, çok şerit: Linux x86_64, Linux ARM64 ve macOS Apple Silicon düzenlerini aynı komutlarla sürüyor; Mission Control (`iosmux ui`, :7777/canlı MJPEG) tek süreçte geliyor
- Ajan için tasarlanmış: varsayılan 15 araçlık profil odaklı, tam profilde 49 araç; AX `rev` önbelleği, Set-of-Mark JPEG ekran görüntüleri, oturum kaydı→akış derleme
- Çarpışma koruması ciddi: fail-closed `flock`, slot başına `max_concurrent_sims`, RAM/disk pay kapıları, SSH üzerinden otoriter uzak Mac kilitleri, kalp atışlı fencing tokenlı kiralar
- Lisans izolasyonu açıkça belgelenmiş: tüm crate'ler MIT; GPL-3.0 x86sim, PolyForm macbox, GPL-2.0 vphone gibi dış araçlar sürece bağlı kalmadan CLI/SSH/soket üzerinden çağrılır, gömülmez
- Hız ölçümleri şeffaf: v0.12.1 anlık görüntüsünde x86sim ekran görüntüsü 3,7 ms, uzak Mac'te simctl açılışı 0,73 sn gibi şerit bazlı sayılar tablolu
- Aktif sürüm temposu: 20 Aralık'ta açıldı, 27 Aralık'ta v0.17.1 yayımlandı; `doctor --fix` ile eksik araçları dry-run planı ve SHA-256 doğrulamalı kurulum sunuyor

## Dezavantajlar
- Tek katkıcı: GitHub katkıcı sayısı 1 gösteriyor; bu ölçekte bir alet çantasında bakım, güvenlik ve sürüm temposu tek kişiye bağlı
- Dış bağımlılıklar ağır: gerçek kullanım x86sim, peek/paron/xtool, uzak Mac/macbox, go-ios/agent-iphone, zsign gibi haricî araçları ve SSH erişimi istiyor; hepsini kurup ayakta tutmak iosmux'u kurmaktan zor
- Lisans matrisi dikkat gerektiriyor: MIT çekirdek temiz ama çağırdığı GPL/PolyForm parçaları kendi lisanslarıyla gelir; kurumsal kullanımda filo tarafı ayrıca incelenmeli
- Çok yeni ve hızlı: v0.17.x, 7 günde 17 küçük sürüm — arayüz/MCP araç adları hızla değişebilir, CI filonu buna göre kilitlemek gerekir
- Karmaşıklık yüzeyi geniş: 49 araç, 5 şerit, kira/kilit/ephemeral clone, QA matrisi; küçük ekip için öğrenme ve hata ayıklama maliyeti yüksek
- Ölçek iddiaları kendi ölçümü: 300 sim ve jetsam notları repoda ama bağımsız doğrulama yok; fiziksel iPhone şeridi RSD/WebDriverAgent kırılganlığına açık

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **127** · Fork: **11** · Açık issue: **0** · Son commit: [2026-12-27](https://github.com/minpeter/iosmux/commit/f123c35132929ebb924b67d5fca281f57611d52e) · Son sürüm: [v0.17.1](https://github.com/minpeter/iosmux/releases/tag/v0.17.1) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/minpeter/iosmux)
- Değerlendirme (2026-12-27): **aktif** — 20 Aralık'ta açıldı, 27 Aralık’ta v0.17.1 çıktı; tek katkıcı olmasına rağmen sürüm temposu ve CI görünürlüğü yüksek, açık issue yok.

## Best practices
- **Senaryo:** İlk kurulum ve sağlık kontrolü → **Nasıl kullanılır:** `cargo build --release` sonrası `iosmux init` ile otomatik keşif yap, `iosmux doctor --preflight` (yarım saniyeden az) ve gerekirse `--strict` ile kapıları gör; araç kurmak için önce `doctor --fix` dry-run planını oku, `--apply`'yi bilinçli ver
- **Senaryo:** Kodlama ajanını bağlamak → **Nasıl kullanılır:** Varsayılan `--profile agent` (15 araç) ile başla, stdio MCP yapılandırmasını Claude Code/Cursor'a ekle; HTTP kullanacaksan `--bearer-token-env` ile tokenı ortamdan ver, loopback dışına token­sız açma
- **Senaryo:** Paralel ajan çakışmasını önlemek → **Nasıl kullanılır:** `--wait-secs` ile FIFO kira kuyruğunu kullan, uzun işlerde TTL'i iş süresine göre ayarla; `iosmux lock status --host macbox` ile uzak kilitleri izle, bayat kilidi `--stale-only` ile kır
- **Senaryo:** Kırık UI akışını küçültmek → **Nasıl kullanılır:** Arızalı TOML/JSON akışını `iosmux shrink` ile 1-minimal örneğe indir, küçülmüş akışı CI'da JUnit XML ile koştur; sırrı `type --secret` ile loglardan gizle
- **Senaryo:** Gönderim öncesi görsel QA → **Nasıl kullanılır:** Yeni ekran görüntüsünü Figma bazıyla `iosmux diff` et, HIG denetimini ve soğuk açılış TTID/TTFD profilini `--json` ile raporla; imza adımında `ship` kuru koşusunu önce gör

## Alternatifler
- **idb (Meta iOS Development Bridge)** — yalnızca macOS'ta köklü iOS simülatör/cihaz otomasyonu istiyorsan; Linux şeridi ve MCP ajan profili yok
- **go-ios / agent-iphone tek başına** — yalnızca fiziksel iPhone USB kontrolü yeterliyse; derleme, kira, QA, Mission Control katmanlarını kendin kurarsın
- **Maestro / Appium** — UI test akışlarına odaklanıyorsan; simülatör filosu, uzak xcodebuild ve imzalama hattı yok
- **x86sim tek başına** — yalnızca Linux x86 VM'siz simülatör istiyorsan; iosmux'un çok şeritli birleştirme ve kilit koruması yok

## Karar özeti
- ✅ **Kullan:** Linux'tan kodlama ajanlarıyla iOS geliştirmek, tek komutluk döngü ve MCP kapısı istiyorsan; kira/kilit korumalarıyla paralel ajan koşturacaksan ve dış araç bağımlılıklarını üstleniyorsan.
- ❌ **Kullanma:** Tek kişilik v0.17.x tempo riskini taşıyamayacaksan; yalnız macOS'ta Xcode kullanıyorsan; GPL/PolyForm parçalarının filo lisansını incelemeden kurumsal dağıtıma çıkacaksan; ya da küçük bir araç seti yeterliyse.
