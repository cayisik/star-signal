# bob — Ajanların betikle 3B model üretip denetlemesini sağlayan motor

**Repo:** https://github.com/Bndrwe/bob · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Bob kısa bir sahne betiğini modele veya görüntüye dönüştürür. Örneğin ajan bir boru kelepçesi çizerken hata iletisindeki satır ve sütuna dönüp betiği düzeltebilir.

## Kullanım alanları
- Baskı için STL hazırlamak.
- Ürün görselinde farklı ışıkları karşılaştırmak.

## Avantajlar
- Tek çalıştırılabilir dosya yeterli.
- GLB ve OBJ çıktıları başka editörlerde açılabilir.

## Dezavantajlar
- Elle düzenlemek için ayrı bir 3B araç gerekir.
- CPU ile ışın izleme uzun animasyonlarda zaman alabilir.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/Bndrwe/bob/commit/689603988d84789473f795b675bbe93106859ee0) · Yıldız: **4378** · Fork: 401 · Açık issue/PR: 70 · Son sürüm: [v1.3.2](https://github.com/Bndrwe/bob/releases/tag/v1.3.2) (2026-12-27)
- Değerlendirme (2026-12-28): Aktif. Hız karşılaştırması 31 parçalık bir teste dayanıyor.

## Best practices
- **Senaryo:** Kelepçe → **Nasıl kullanılır:** 25 mm boru için STL dosyasındaki iç çapı dilimleyicide ölçün.
- **Senaryo:** Işık → **Nasıl kullanılır:** Önce --preview ile sahneyi kontrol edin, ardından tek kare alın.

## Alternatifler
- **OpenSCAD** — parametrik parçalar için.
- **Blender** — elle modelleme için.

## Karar özeti
- ✅ **Kullan:** Ajanın betik üzerinden model varyasyonları üretmesini istiyorsan.
- ❌ **Kullanma:** Geometriyi fareyle doğrudan şekillendirmek istiyorsan.
