# frame-rust — Windows masaüstünde videoları ve Live2D modellerini duvar kâğıdı olarak oynatır

**Repo:** https://github.com/aliumutidiz/frame-rust · **Dil:** Rust · **Lisans:** GPL-3.0

## Ne işe yarar?
frame-rust, Windows masaüstünde video, web sayfası, Live2D karakter ve Wallpaper Engine sahnelerini duvar kâğıdı olarak oynatan ücretsiz bir uygulamadır. Steam'deki Wallpaper Engine aboneliklerin varsa kitaplığa hazır gelir; yoksa kendi videolarını veya ücretsiz kaynakları kullanabilirsin. Saat, hava durumu ve müzik gibi 119 masaüstü aracı da var. Linux sürümü deneysel.

## Kullanım alanları
- Mevcut Wallpaper Engine arşivini açık kaynak uygulamada kullanmak.
- Her monitöre farklı hareketli duvar kâğıdı koymak.
- Müzik çalarken albüm kapağını arka plana taşımak.
- Masaüstüne saat, takvim ve sistem göstergesi eklemek.
- OLED ekranda görüntüyü zamanla değiştirmek.

## Avantajlar
- **Oyuna engel olmaz:** tam ekran, kilit ekranı ve pil tasarrufunda duraklar.
- **Hafif boşta kullanım:** arayüz kapanınca 1 MB'den az etkin bellek bildiriliyor.
- **Türkçe arayüz** var; hesap, telemetri ve ücret yok.
- **Kendi aracını yapabilirsin:** tek JSON dosyasıyla yeni gösterge ekleniyor.
- **Dosyaların kaynağı doğrulanabilir:** GitHub derleme kanıtı sunuluyor.

## Dezavantajlar
- **Her sahne aynı görünmez:** bazı efekt, özel gölgelendirici ve 3B ışıklar Wallpaper Engine'den farklı.
- **Workshop için asıl uygulama gerekir:** sahne ve hazır gölgelendiriciler Wallpaper Engine kurulumundan okunuyor.
- **3.7.0 ve öncesi imzasız:** SmartScreen veya antivirüs uyarı verebilir.
- **Linux pürüzlü:** çoğunlukla GNOME'da denenmiş, otomatik güncelleme ve masaüstü araçları yok.
- **Bellek sahneye bağlı:** 55 katmanlı örnek 134 MB kullanıp 474 MB ayırıyor; ekran kartı belleği ayrı.
- **GPL-3.0:** kodu ürününe gömersen paylaşım koşulları uygulanır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.753** · Fork: **127** · Açık issue/PR: **23** · Son commit: [2026-12-29](https://github.com/aliumutidiz/frame-rust/commit/7d3e553367226b13a62579e5f44f36e51a6937b1) · Son sürüm: [v3.7.0](https://github.com/aliumutidiz/frame-rust/releases/tag/v3.7.0) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/aliumutidiz/frame-rust)
- Değerlendirme (2026-12-30): **çok aktif** — 13 Aralık 2026'da açıldı ve iki haftada 3.7.0'a geldi. Açık kayıtlarda müzik algılama ve çeviri katkıları var. Belgeler incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** Geçiş → **Nasıl kullanılır:** Wallpaper Engine'i silmeden üç zor sahneyi iki uygulamada karşılaştır.
- **Senaryo:** Dizüstü → **Nasıl kullanılır:** Pilde duraklamayı açık tut, videoyu 30 FPS ile dene ve ekran kartı belleğini de izle.
- **Senaryo:** Güvenli kurulum → **Nasıl kullanılır:** Resmî sürümü indir ve `gh attestation verify` ile kaynağını kontrol et.
- **Senaryo:** Yayın yapmak → **Nasıl kullanılır:** Workshop görselini videonda kullanmadan önce sanatçısının iznine bak; uygulama lisansı görseli kapsamaz.

## Alternatifler
- **Wallpaper Engine** — Workshop sahnelerinde en yüksek uyumluluk istiyorsan.
- **Lively Wallpaper** — Windows'ta video ve web arka planı için daha eski bir açık kaynak seçenek arıyorsan.
- **Rainmeter** — Yalnız masaüstü göstergeleri gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Windows'ta video, Live2D ve mevcut sahnelerini ücretsiz tek uygulamada kullanmak istiyorsan.
- ❌ **Kullanma:** Bütün Workshop sahnelerinin birebir çalışması veya sorunsuz Linux desteği şartsa.
