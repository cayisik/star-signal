# figOS — Yuvarlak dokunmatik ekranlı ESP32-S3 kartları için işletim sistemi

**Repo:** https://github.com/lcoutodemos/figOS · **Dil:** C · **Lisans:** Apache-2.0

## Ne işe yarar?
figOS, yuvarlak dokunmatik ekranlı ESP32-S3 cihazlar için küçük bir işletim sistemidir. Saat ekranı, uygulama menüsü, bildirim, hızlı ayar ve hazır arayüz parçaları sunar. Uygulamalar C ile yazılabilir veya WebAssembly olarak USB'den yüklenebilir. Kart almadan önce bütün sistemi macOS ya da Windows'taki simülatörde deneyebilirsin.

## Kullanım alanları
- Masa üstü kumanda veya akıllı düğme yapmak.
- Yuvarlak ekranda saat, hava durumu ve zamanlayıcı göstermek.
- Termostat arayüzü denemek.
- Ajanla küçük cihaz uygulaması geliştirmek.

## Avantajlar
- **Kartsız başlanır:** simülatör aynı sistemi fareyle çalıştırıyor.
- **Yuvarlak ekrana özel:** sekiz denetim çember düşünülerek hazırlanmış.
- **On bir örnek uygulama:** çalışan koddan uyarlayabilirsin.
- **Buluta gerek yok:** bilgisayar bağlantısı aynı ağda, uygulama bazında izinle kuruluyor; lisans Apache 2.0.

## Dezavantajlar
- **Yalnız iki kart ana dalda destekleniyor;** başka M5Stack ve LilyGO modelleri PR veya istek hâlinde.
- **Akıllı saat hazır değil:** Bluetooth, telefon bildirimi ve kablosuz güncelleme yok.
- **C arayüzü değişebilir:** 0.1 geliştirici ön izlemesinde uyumluluk sözü verilmiyor.
- **Kart ayrıntısı önemli:** Waveshare'in 32 MB sürümü isteniyor; saat pili ve titreşim yok.
- **Linux simülatörü az denenmiş;** son ana dal değişikliği 18 Aralık.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **372** · Fork: **39** · Açık issue/PR: **17** · Son commit: [2026-12-18](https://github.com/lcoutodemos/figOS/commit/b82f0420d1c4a9c386278a0101a6349d3eb4d0fb) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/lcoutodemos/figOS)
- Değerlendirme (2026-12-30): **erken aşama** — 15 Aralık 2026'da açıldı. Yeni kart katkıları sürüyor, ama kararlı sürüm yok. Belgeler ve kayıtlar incelendi, karta yazılmadı.

## Best practices
- **Senaryo:** Satın almadan önce → **Nasıl kullanılır:** `bin/figos sim` ile uygulamanı 240 ve 466 piksel ekranda dene.
- **Senaryo:** İlk uygulama → **Nasıl kullanılır:** `bin/figos new app` şablonundan tek düğme yap, uzun Türkçe başlığın kenarda kesilmediğini kontrol et.
- **Senaryo:** Kumanda → **Nasıl kullanılır:** Altı haneli eşleme kodunu iki ekranda karşılaştır, yalnız gereken bilgisayar izinlerini ver.

## Alternatifler
- **LVGL** — Farklı kart ve ekran biçimlerinde arayüz yapacaksan.
- **ESPHome** — Ev otomasyonu sensörü ana işinse.
- **ZSWatch** — Bluetooth ve telefon bildirimi bulunan açık saat projesi arıyorsan.

## Karar özeti
- ✅ **Kullan:** Desteklenen yuvarlak ESP32-S3 kartında kendi küçük arayüzünü geliştirmek istiyorsan.
- ❌ **Kullanma:** Günlük akıllı saat, telefon bildirimi veya değişmeyen uygulama arayüzü gerekiyorsa.
