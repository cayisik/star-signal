# baku — Ajanların Blender sahnelerini arayüz açmadan düzenlemesini sağlayan araç

**Repo:** https://github.com/anomalyco/baku · **Dil:** Rust · **Lisans:** GPL-3.0-or-later

## Ne işe yarar?
Baku her belge için bir Blender sürecini açık tutar. Ajan CLI veya MCP üzerinden Psychoscript ile sahneyi değiştirir ve sonucu bir kontrol karesinde görebilir.

## Kullanım alanları
- Ürün görsellerinde kamera açılarını karşılaştırmak.
- Bir malzemenin farklı ışıklarda görünümünü sınamak.
- Bir sahneden kare dizisi üretmek.

## Avantajlar
- Ardışık düzenlemelerde Blender yeniden açılmaz.
- Anlık görüntüler önceki sahne durumuna dönmeyi kolaylaştırır.
- GPU işçileri yüklü gölgelendiricileri tekrar kullanabilir.

## Dezavantajlar
- Mevcut Python betikleri doğrudan çalışmaz.
- Canlı simülasyon önbelleği ayrı GPU sürecine taşınmaz.
- Beklemeye alınan oturumların kaydedilmemiş değişiklikleri varsayılan 24 saatlik süre dolunca silinebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.703** · Fork: **91** · Açık issue/PR: **45** · Son commit: [2026-12-28](https://github.com/anomalyco/baku/commit/b47416b2015f4be54db95f5518f5403a0974dfb9) · Son sürüm: [v0.7.5](https://github.com/anomalyco/baku/releases/tag/v0.7.5) (2026-12-18) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/anomalyco/baku)
- Değerlendirme (2026-12-28): Geliştirme sürüyor. Son düzeltmeler sürüm paketinden daha yeni.

## Best practices
- **Senaryo:** Simülasyon → **Nasıl kullanılır:** GPU render öncesinde desteklenen simülasyonu dosyaya kaydedin veya Cycles CPU kullanın.
- **Senaryo:** Uzun çalışma → **Nasıl kullanılır:** Oturumu beklemeye almadan önce sahneyi ayrı bir dosyaya kaydedin.

## Alternatifler
- **Blender CLI** — mevcut Python otomasyonları için.
- **Blender arayüzü** — elle modelleme için.

## Karar özeti
- ✅ **Kullan:** Ajanın aynı sahneyi birçok küçük adımda düzenleyecekse.
- ❌ **Kullanma:** İş akışın doğrudan Python eklentisi çalıştırmaya bağlıysa.
