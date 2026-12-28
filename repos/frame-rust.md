# frame-rust — Windows masaüstünde videoları ve Live2D modellerini duvar kâğıdı olarak oynatır

**Repo:** https://github.com/aliumutidiz/frame-rust · **Dil:** Rust · **Lisans:** GPL-3.0

## Ne işe yarar?
frame-rust hareketli içeriği simgelerin arkasında oynatır. Steam’deki Wallpaper Engine aboneliklerini okuyabilir. Yerel videolar için Wallpaper Engine gerekmez.

## Kullanım alanları
- Kısa bir videoyu arka planda döndürmek.
- Mevcut sahne arşivini yeniden kullanmak.

## Avantajlar
- Yönetim penceresi kapanınca arayüz bellekten çıkar.
- Pil tasarrufu açıldığında oynatma duraklar.

## Dezavantajlar
- Windows yönetim arayüzü WebView2 gerektirir.
- Linux desteği deneysel ve testler ağırlıkla GNOME üzerinde yapılmış.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/aliumutidiz/frame-rust/commit/f06192b2e2bab2151b9cd30eada92bef61f6a443) · Yıldız: **2417** · Fork: 106 · Açık issue/PR: 11 · Son sürüm: [v3.5.0](https://github.com/aliumutidiz/frame-rust/releases/tag/v3.5.0) (2026-12-27)
- Değerlendirme (2026-12-28): Aktif. Linux paketinde Ubuntu ve GNOME sürüm şartlarını kontrol edin.

## Best practices
- **Senaryo:** Pil → **Nasıl kullanılır:** Aynı videoda pil tasarrufunu açıp GPU kullanımını karşılaştırın.
- **Senaryo:** Uyumluluk → **Nasıl kullanılır:** Arşivi taşımadan önce parçacık efektli bir sahneyi aslıyla karşılaştırın.

## Alternatifler
- **Lively Wallpaper** — web ve video arka planları için.
- **Wallpaper Engine** — Workshop sahnelerini kendi motorunda oynatmak için.

## Karar özeti
- ✅ **Kullan:** Windows’ta video ve Live2D arşivini birlikte kullanıyorsan.
- ❌ **Kullanma:** Farklı Linux masaüstlerinde doğrulanmış destek gerekiyorsa.
