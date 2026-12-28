# mov2rig — Videodaki hareketleri karakter iskeletine aktarma

**Repo:** https://github.com/dextune/mov2rig · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
MOV2RIG kişi başına 33 noktayı izler ve seçilen kişinin hareketini bir robota veya özel karaktere aktarır. Kaynak görüntüyle animasyonu eşzamanlı izleyebilirsiniz.

## Kullanım alanları
- Bir dans adımını farklı karakterlerde denemek.
- İki dansçının yolları kesiştiğinde takibi kontrol etmek.

## Avantajlar
- Çevrimdışı HTML oynatıcıda sahneyi döndürebilirsiniz.
- Yedi örnek klip zor çekimleri de kapsar.

## Dezavantajlar
- Takip kişi değiştirdiğinde elle düzeltme gerekebilir.
- Blender adaptörü GPL-3.0-or-later kapsamındadır. Modellerin ve medyanın koşulları ayrıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **225** · Fork: **26** · Açık issue/PR: **1** · Son commit: [2026-12-21](https://github.com/dextune/mov2rig/commit/281a6af68d2d57ccc6634e59f1d495ce6e43113b) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/dextune/mov2rig)
- Değerlendirme (2026-12-28): Sürüm yayımlanmamış. Belgelenmiş başarısız örnekler değerlendirmeyi kolaylaştırıyor.

## Best practices
- **Senaryo:** Takip → **Nasıl kullanılır:** Geçiş anındaki kimlikleri ve `take/qa.json` kararlarını inceleyin.
- **Senaryo:** Render → **Nasıl kullanılır:** Önce işaretlenen aralıkta el hareketlerinin ritmini karşılaştırın.

## Alternatifler
- **MediaPipe Pose** — ham vücut noktaları için.
- **Blender** — elle animasyon düzeltmek için.

## Karar özeti
- ✅ **Kullan:** Kısa bir performansı karakter üzerinde önizlemek istiyorsan.
- ❌ **Kullanma:** Örtüşen oyuncularda kesintisiz ve denetimsiz takip gerekiyorsa.
