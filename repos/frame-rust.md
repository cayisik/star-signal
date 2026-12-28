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
- **Veri tarihi 2026-12-28:** Yıldız: **2.527** · Fork: **113** · Açık issue/PR: **18** · Son commit: [2026-12-28](https://github.com/aliumutidiz/frame-rust/commit/66541b6db20d502b4e1b01baed415f9094c0a0ca) · Son sürüm: [v3.5.0](https://github.com/aliumutidiz/frame-rust/releases/tag/v3.5.0) (2026-12-27) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/aliumutidiz/frame-rust)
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
