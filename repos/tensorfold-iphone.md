# tensorfold-iphone — iPhone’da çevrimdışı sesli ve yazılı sohbet

**Repo:** https://github.com/ThinkOffApp/tensorfold-iphone · **Dil:** Swift · **Lisans:** AGPL-3.0

## Ne işe yarar?
LocalFrontier, indirilen beş modelden biriyle telefonda yanıt üretir. Büyük Qwen4 modelinde TensorFold, her adımda gereken uzman ağırlıklarını depolamadan belleğe taşır.

## Kullanım alanları
- Uçakta e-posta taslağı yazmak.
- Aynı soruyu küçük ve büyük modellerle karşılaştırmak.

## Avantajlar
- Apple sesleriyle yanıtları dinleyebilirsiniz.
- Motor sürümleri ENGINE_PINS.json içinde kayıtlıdır.

## Dezavantajlar
- LFM3 bile 3,5 GB, Qwen4 yaklaşık 47 GB yer ister.
- Uygulama AGPL-3.0, ayrı motor Apache-2.0 lisanslıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **463** · Fork: **62** · Açık issue/PR: **10** · Son commit: [2026-12-27](https://github.com/ThinkOffApp/tensorfold-iphone/commit/ba561e7313b825dcc068be009c990cd4804c73ef) · Son sürüm: [v0.7](https://github.com/ThinkOffApp/tensorfold-iphone/releases/tag/v0.7) (2026-12-22) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/ThinkOffApp/tensorfold-iphone)
- Değerlendirme (2026-12-28): Aktif önizleme. README’deki 0.7.2 özelliklerini v0.7 paketinde varsaymayın.

## Best practices
- **Senaryo:** Depolama → **Nasıl kullanılır:** Önce LFM3 ile beş kısa taslak hazırlayıp eksikleri kaydedin.
- **Senaryo:** Seyahat → **Nasıl kullanılır:** Modeli indirdikten sonra uçak modunda sesli yanıtı sınayın.

## Alternatifler
- **PocketPal AI** — GGUF modellerini denemek için.
- **MLX Swift** — kendi uygulamanıza çıkarım eklemek için.

## Karar özeti
- ✅ **Kullan:** İnternetsiz sohbet için telefonda model saklayabiliyorsan.
- ❌ **Kullanma:** Boş alanın birkaç GB ile sınırlıysa veya tüm cihazlarda aynı hız gerekiyorsa.
