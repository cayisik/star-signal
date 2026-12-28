# GeoMeshy — kodla üç boyutlu oyun modelleri oluşturma

**Repo:** https://github.com/LucasLuchetta/GeoMeshy · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
GeoMeshy, geometrik parçaları hacim işlemleriyle birleştirip oyun motoruna aktarılabilir modeller üretir. Bir ajan MCP üzerinden çalışabilir ve varyasyonları tek görselde karşılaştırabilir.

## Kullanım alanları
- Aynı binanın farklı çatılarını üretmek.
- Hareketli kapısı olan bir araç hazırlamak.

## Avantajlar
- GLB içinde parça adları, dönme merkezleri ve PBR malzemeleri korunur.
- Otomatik UV açma ve normal haritası üretimi var.

## Dezavantajlar
- Kodla biçim tarif etmek alışkanlık ister.
- Otomatik UV ve eklem ağırlıkları hedef motorda görsel kontrol gerektirir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **330** · Fork: **37** · Açık issue/PR: **0** · Son commit: [2026-12-27](https://github.com/LucasLuchetta/GeoMeshy/commit/768e60556d993fe4c73654ce45ce9b436d0ba829) · Son sürüm: [v0.2.1](https://github.com/LucasLuchetta/GeoMeshy/releases/tag/v0.2.1) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/LucasLuchetta/GeoMeshy)
- Değerlendirme (2026-12-28): Aktif 0.2 serisi. Örnekleri kullandığınız sürümle eşleştirin.

## Best practices
- **Senaryo:** Varyasyon → **Nasıl kullanılır:** vary ile yalnızca çatı eğimini değiştirip siluetleri karşılaştırın.
- **Senaryo:** Aktarım → **Nasıl kullanılır:** Kapıyı oyun motorunda 90 derece döndürüp menteşe konumunu doğrulayın.

## Alternatifler
- **Blender** — elle modelleme için.
- **OpenSCAD** — parametrik mekanik parçalar için.

## Karar özeti
- ✅ **Kullan:** Benzer oyun nesnelerini koddan tekrar üretmek istiyorsan.
- ❌ **Kullanma:** Modeli doğrudan fırçayla şekillendirmek istiyorsan.
