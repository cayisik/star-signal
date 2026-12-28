# figOS — Yuvarlak dokunmatik ekranlı ESP32-S3 kartları için işletim sistemi

**Repo:** https://github.com/lcoutodemos/figOS · **Dil:** C · **Lisans:** Apache-2.0

## Ne işe yarar?

Saat ekranı, uygulama menüsü ve bildirimleri tek bir sistemde toplar. Masaüstü simülatörüyle kartı edinmeden önce uygulama akışını deneyebilirsiniz.

## Kullanım alanları

- Masaüstü kumandası tasarlama
- Dairesel termostat arayüzü hazırlama
- Kaydırma hareketlerini sınama
- Örneklerden C uygulaması öğrenme

## Avantajlar

- Sekiz denetim yuvarlak ekrana göre tasarlanmış.
- On bir örnek uygulama var.
- Simülatör tüm sistemi çalıştırıyor.
- Link, uygulama bazında erişim izni sunuyor.

## Dezavantajlar

- Belgelenen donanım iki kartla sınırlı.
- C geliştirme arayüzü deneysel.
- Uygulamalar cihaz yazılımına derlenir.
- Web üzerinden yükleme henüz kartta denenmemiş.

## Repo sağlığı

- **Veri tarihi 2026-12-28:** Yıldız: **221** · Fork: **26** · Açık issue/PR: **15** · Son commit: [2026-12-18](https://github.com/lcoutodemos/figOS/commit/b82f0420d1c4a9c386278a0101a6349d3eb4d0fb) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/lcoutodemos/figOS)
- Değerlendirme (2026-12-28): aktif.

## Best practices

- **Senaryo:** Menü → **Nasıl kullanılır:** Simülatörde uzun başlıkların çember kenarında kesilip kesilmediğini kontrol edin.
- **Senaryo:** Kumanda → **Nasıl kullanılır:** Eşleme kodunu iki ekranda karşılaştırıp yalnızca Controller’a izin verin.
- **Senaryo:** Kart seçimi → **Nasıl kullanılır:** Lamba örneği için CrowPanel seçin.

## Alternatifler

- **LVGL** — Farklı ekran biçimlerine özel arayüz geliştirmek için.
- **ESPHome** — Ev otomasyonuna sensör eklemek için.

## Karar özeti

- ✅ **Kullan:** Desteklenen yuvarlak kartlarda C ile uygulama geliştirecekseniz.
- ❌ **Kullanma:** Bağımsız uygulama paketleri yüklemeniz gerekiyorsa.
