# rune — Anomaly'nin kendi çizicisi, metin yığını ve yaylarıyla gelen GPU tabanlı native Rust UI çatısı

**Repo:** https://github.com/anomalyco/rune · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Rune, OpenCode ekibinin (Anomaly) Rust ile yazdığı native UI çatısıdır. macOS, Windows, Linux, iOS ve deneysel web hedeflerinde aynı kodla çalışır; kendi GPU çizicisi (Apple'da Metal, diğerlerinde wgpu), Taffy tabanlı düzen motoru, Parley tabanlı metin yığını ve "spring" (yay) animasyonları vardır. En ayırt edici yanı: her uygulama başsız (headless) çalışabilir — bir kodlama ajanı arayüzü PNG'ye render edip eleman ağacını dökerek kendi işini kontrol edebilir. Kurulum git bağımlılığıyla sabit bir `dev` revizyonuna pinlenir: `rune = { git = "...", rev = "<dev rev>" }`; CLI için `cargo install --git ... rune-cli`.

## Kullanım alanları
- Rust ile tek kod tabanından masaüstü + mobil + web hedefleyen native uygulama yazmak (OpenCode Desktop ve Hex bu çatıyla taşınıyor)
- Kodlama ajanına UI yaptırıp çıktıyı PNG, eleman ağacı ve betikli girdiyle otomatik doğrulatmak
- Spring animasyonu ve 120 Hz akıcılık ürünün "hissi"nin parçası olan araçlar geliştirmek
- Electron/Chromium kabuğunu hafif native kabukla değiştirmek (bellek ve dağıtım boyutu hedefi)
- `rune-kit` bileşen kütüphanesi ve `rune bundle` ile imzalı masaüstü paketi üretmek
- Kendi kutusunda (overlay/HUD/tray) GPU yüzeyi ve media/`NativeSurface` entegrasyonu kuran araçlar

## Avantajlar
- Ajan-öncelikli geliştirme akışı: build çıktısı `--snap` (PNG), `--tree` (dikdörtgen ağacı), `--script` ile başsız doğrulanabilir
- Kapsam geniş: tek kodla macOS, Windows, Linux, Android, (yapım aşamasında) iOS ve deneysel web; kutu içi `rune-kit` ve canlı bileşen galerisi
- MIT lisansı, sıfır vendored crate iddiası, `check_rune_pins.py` ile pin tutarlılık kontrolü; `rune dev` sıcak yeniden yükleme ve `rune bundle`
- Düzenleyici/ajan ekosistemiyle (Anomaly ürünleri) gerçek üretim kullanımı; hızlı yanıt: issue'lar genelde saatler içinde kapanıyor
- Kendi renderer'ı sayesinde Electron'a kıyasla belirgin bellek tasarrufu (M4'te ~192 MB, ~3,7× az) iddiası
- Issue üzerinden hızlı geri bildirim döngüsü (PR kabul edilmese de bakım ekibi/ajanlar hızlı düzeltiyor)

## Dezavantajlar
- **Sürüm yok, pre-release:** yayınlanmış release/etiket yok; crates.io'da yalnızca `0.0.0-dev.N` anlık görüntüleri var. Kullanım git rev pinine ve vendored fork'lar için `[patch.crates-io]` bloğuna bağlı — pin yönetimi kırılgan
- **Çok genç ve API oynak:** repo 22 Ekim 2026'da açıldı; 2 ayda 1.600+ commit. Kırıcı değişiklikler sık, üretimde uzun ömürlü proje için riskli
- **Test ve kod kalitesi tartışması:** HN'de (Kasım 2026) "test yok" ve "yüzlerce code smell, bakımı zor" eleştirileri öne çıktı; savunucular hızlı hareketi gösteriyor. Bağımsız inceleme de orta katmanda zorunlu sınır/CI kapıları olmadığını yazıyor
- **PR kabul edilmiyor:** katkı yalnızca issue üzerinden; dışarıdan yama gönderemezsin, düzeltmeyi bakım ekibinin ajanlarına bırakırsın
- **Platform GPU sorunları:** Linux'ta Vulkan cihaz kaybı ve GL'e otomatik düşmeme (issue #11032), Windows'ta GPU modunda metnin kaybolması, macOS'ta 120 Hz ekranda 60 fps'e düşme/atlama raporları (#204), eski/Raspberry Pi GPU'larda ilk shader derlemesinin 10+ dakika sürmesi (#10364)
- **Dokümantasyon ve demo:** canlı web demosu yok; README ve belgeler hızla değişen koda göre geride kalabiliyor; Windows'ta `dxcompiler.dll`/`d3dcompiler_47.dll` eksikliği gibi kurulum sürtünmeleri var

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **13.662** · Fork: **614** · Açık issue/PR: **198** · Son commit: **2026-12-22** · Son sürüm: **yok** · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-22, 13.662 yıldız ve 614 fork'a rağmen hâlâ release yok; günlük commit temposu dev dalında sürüyor.

## Best practices
- **Ajanla UI geliştirme:** Ajana "Build me a X with Rune (github.com/anomalyco/rune). Start from examples/hello and check your work headlessly." komutunu ver; `examples/hello`, `examples/README.md` ve `crates/rune/README.md` başlangıç noktası olsun, her değişiklikte `--snap` + `--tree` ile doğrula.
- **Pin yönetimi:** `dev` revizyonunu bir commit SHA'sına sabitleyin; tüm rune satırları (companion crate'ler dahil) aynı URL ve aynı `rev` olsun; her yükseltmeden önce `scripts/check_rune_pins.py` çalıştırın.
- **Hızlı prototip:** `cargo install --git https://github.com/anomalyco/rune --rev <dev rev> rune-cli` → `rune new my-app` → `rune dev` → `rune bundle` akışıyla tek komutla iskelet, canlı yenileme ve paketleme.
- **GPU sorunlarında kaçış yolu:** Linux/Apple Silicon'da Vulkan cihaz kaybı olursa `RUNE_GPU_BACKEND=gl`; Windows'ta GPU başlamazsa uygulama ayarlarından CPU renderer'a düşün; Windows GNU toolchain'de MSYS2 binutils (`dlltool`) gerekir.
- **Katkı ve geri bildirim:** PR denemeyin; hatayı/isteği issue olarak, platform + GPU + yeniden üretim adımlarıyla açın, güvenlik açığını `SECURITY.md` üzerinden özel bildirin.

## Alternatifler
- **GPUI (Zed)** — masaüstü odaklı, yayınlanmış sürüm/crates.io paketi ve Zed/Delta gibi yıllara dayanan üretim kanıtı istiyorsan; mobil/web kapsamı Rune kadar geniş değil
- **egui** — olgun, stabil, araç/panel arayüzlerini hızlıca kurmak istiyorsan; native görünüm ve spring odaklı değil
- **Iced** — Elm mimarisi ve daha oturmuş ekosistemle klasik masaüstü uygulaması istiyorsan
- **Slint** — deklaratif DSL ve hafif gömülü hedefler istiyorsan (lisans GPL/ticari seçenekli)
- **Makepad** — canlı shader/`script_mod!` tasarım döngüsü ve mobil kapsam istiyorsan
- **Tauri / Electron** — web teknolojileriyle mevcut ekibi ve kütüphaneleri kullanmak yeterliyse

## Karar özeti
- ✅ **Kullan:** Lisansta MIT istiyorsan ve ajanın UI üzerinde başsız PNG/ağaç doğrulamasıyla çalışacağı bir araç/prototip geliştiriyorsan; git pin yönetimini ve kırıcı değişiklik riskini şimdilik göze alabiliyorsan; Anomaly ekosistemine yakınsan.
- ❌ **Kullanma:** Kararlı API, release hattı, test kapsamı ve uzun ömürlü üretim desteğine ihtiyaç duyan müşteri ürünleri için; PR ile katkı vermen gerekiyorsa; Linux Vulkan/Windows GPU uyumluluğu sunucu veya zayıf GPU'larda kritikse; ekibin Rust ve GPU arayüz çatılarına yabancıysa.
