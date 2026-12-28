# terrabanana — renkli eskizlerden üç boyutlu arazi üretimi

**Repo:** https://github.com/xikhar/terrabanana · **Dil:** JavaScript · **Lisans:** Belirtilmemiş

## Ne işe yarar?
Kar, kaya ve su alanlarını renklerle çizersiniz. Tarayıcı, fal üzerinden üretilen derinlik haritasından ana yükseltileri, yüzey normallerinden küçük ayrıntıları çıkarıp birleştirir.

## Kullanım alanları
- Oyun adası tasarlamak.
- Erozyonun yamaçlara etkisini incelemek.

## Avantajlar
- Dört örnek anahtarsız açılır.
- GLB modeli ve PNG haritaları ayrı alınabilir.

## Dezavantajlar
- Yeni arazi başına dört fal çağrısı yapılır. Eskiz cihaz dışına çıkar.
- Lisans belirtilmemiş. Yükseklikler tahminidir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **208** · Fork: **20** · Açık issue/PR: **1** · Son commit: [2026-12-10](https://github.com/xikhar/terrabanana/commit/baceade1312bd01b35d8603d64c758dc02891444) · Son sürüm: yok · Son push: 2026-12-10 · Arşiv: hayır · [GitHub](https://github.com/xikhar/terrabanana)
- Değerlendirme (2026-12-28): Aralıkta güncellenmiş, paketlenmiş sürüm yok. Çalışan commit’i kaydedin.

## Best practices
- **Senaryo:** Kıyı → **Nasıl kullanılır:** Örnek adada su maskesini kıyı çizgisiyle karşılaştırın.
- **Senaryo:** Aktarım → **Nasıl kullanılır:** GLB dosyasını Blender’da açıp ölçeği bir karakterle kontrol edin.

## Alternatifler
- **Gaea** — prosedürel arazi için.
- **QGIS** — ölçülmüş yükseklik verileri için.

## Karar özeti
- ✅ **Kullan:** Renkli bir krokiden oynanabilir alan taslağı çıkarmak istiyorsan.
- ❌ **Kullanma:** Gerçek rakım veya tamamen yerel üretim gerekiyorsa.
