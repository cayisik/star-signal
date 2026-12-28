# Warehouse Twin — Depo kayıtlarını üç boyutlu oynatan simülasyon altyapısı

**Repo:** https://github.com/crateosai/warehouse-twin · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Zaman damgalı toplama kayıtlarını depo planına yerleştirir. Raflar arasında tahmin edilen rotaları işaretler ve değişiklikleri simülasyonda karşılaştırmanızı sağlar.

## Kullanım alanları
- Vardiya incelemesi
- Robot akışı denemesi
- Raf yerleşimi karşılaştırması
- Stok hareketi kontrolü

## Avantajlar
- Tahminleri gözlemlerden ayırır.
- CSV, XLSX ve EPCIS JSON kabul eder.
- Sentetik örneklerle denenebilir.
- Tekrarlar ZIP olarak aktarılabilir.

## Dezavantajlar
- Geliştirici önizlemesi aşamasında.
- Toplama kayıtları gerçek yürüyüş yolunu kanıtlamaz.
- Canlı izleme için veri bağlantısı gerekir.
- Tarayıcıda saklanan çalışmaların paylaşımı ayrıca yapılır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **159** · Fork: **37** · Açık issue/PR: **1** · Son commit: [2026-12-18](https://github.com/crateosai/warehouse-twin/commit/a1ead1f3d9bf1d86a2775005a76aabee40bd2d85) · Son sürüm: [v0.1.3](https://github.com/crateosai/warehouse-twin/releases/tag/v0.1.3) (2026-12-16) · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/crateosai/warehouse-twin)
- Değerlendirme (2026-12-28): Aktif, saha doğrulaması kullanıcıya ait.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Bir vardiyanın raf kodlarını planla eşleştirin.
- **Senaryo:** Stok → **Nasıl kullanılır:** Açılış bakiyelerini yükleyip kapanış sayımıyla karşılaştırın.
- **Senaryo:** Yerleşim → **Nasıl kullanılır:** Aynı siparişlerle iki raf düzenini sınayın.

## Alternatifler
- **SimPy** — Python ile özel olay modelleri için.
- **AnyLogic** — birden çok simülasyon yöntemini birleştirmek için.

## Karar özeti
- ✅ **Kullan:** Vardiya kayıtlarını görselleştirip yerleşim varsayımlarını sınayacaksanız.
- ❌ **Kullanma:** Yalnızca toplama kayıtlarıyla kesin konum takibi bekliyorsanız.
