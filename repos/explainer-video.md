# explainer-video — Kodla seslendirmeli açıklayıcı video hazırlayan ajan becerisi

**Repo:** https://github.com/doorlessai/explainer-video · **Dil:** HTML · **Lisans:** MIT

## Ne işe yarar?
Kodlama ajanı anlatımı Three.js ve Canvas sahnelerine dönüştürür. Chromium kareleri üretir, FFmpeg ses ve görüntüyü 1080p MP4 dosyasında birleştirir.

## Kullanım alanları
- Ürün modelini döndürerek göstermek.
- Bir grafiği adım adım açıklamak.
- Bir dersin altyazılı sürümünü hazırlamak.

## Avantajlar
- 133 şablon başlangıç noktası sunar.
- Etiketleri sahne kodunda düzeltebilirsiniz.
- Yerel render için ücretli video API’si gerekmez.

## Dezavantajlar
- Kodlama ajanının ücretleri ayrı olabilir.
- edge-tts ile seslendirme internet gerektirir.
- Çakışma denetimi grafikteki sayıların doğruluğunu sınamaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **7.328** · Fork: **1.161** · Açık issue/PR: **4** · Son commit: [2026-12-28](https://github.com/doorlessai/explainer-video/commit/342e7a0d4ec2924d45d6bac742a09133706b5198) · Son sürüm: yok · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/doorlessai/explainer-video)
- Değerlendirme (2026-12-28): Aktif. Son değişiklikler galeri ve rehberlere odaklanıyor.

## Best practices
- **Senaryo:** Grafik → **Nasıl kullanılır:** Önce tek sahne üretin ve eksenleri kaynak tabloyla karşılaştırın.
- **Senaryo:** Çeviri → **Nasıl kullanılır:** En uzun altyazıyı küçük ekranda kontrol edin.

## Alternatifler
- **Manim** — matematik animasyonları için.
- **Remotion** — React ile video bileşenleri yazmak için.

## Karar özeti
- ✅ **Kullan:** Sık güncellenen grafiklerle kısa videolar hazırlıyorsan.
- ❌ **Kullanma:** Tüm kurguyu görsel zaman çizelgesinde yapmak istiyorsan.
