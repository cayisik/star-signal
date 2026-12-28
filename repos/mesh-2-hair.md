# mesh-2-hair — Tek parça GLB portrelerden düzenlenebilir saç ve sakal telleri üretimi

**Repo:** https://github.com/vibegameengine/mesh-2-hair · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Araç, yeşil maskeyle işaretlenmiş teni saçtan ayırıp saç altında kalan kafatasını yeniden oluşturuyor. Tarayıcıda üretilen eğrileri fırçalarla düzenleyip Alembic olarak aktarabilirsiniz.

## Kullanım alanları
- Büste gömülü saçı ayırmak.
- Kaş yönünü değiştirmek.
- Sakal uzunluğunu ayarlamak.
- Oyun için saç kartları hazırlamak.

## Avantajlar
- Beş bölgeyi ayrı ele alıyor.
- Yedi fırça arasında tarama ve kesme var.
- Hareketi canlı önizleyebilirsiniz.
- JSON çıktısı özel araçlara veri taşıyor.

## Dezavantajlar
- Ten ve giysi için renk maskesi hazırlamak gerekiyor.
- Önizleme WebGPU desteğine bağlı.
- Saçın altındaki yüzey tahmini olarak tamamlanıyor.
- Yoğun tellerin hedef cihazdaki maliyeti ayrıca ölçülmeli.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **631** · Fork: **86** · Açık issue/PR: **11** · Son commit: [2026-12-23](https://github.com/vibegameengine/mesh-2-hair/commit/7024f0399b3382e0c490a2a0fcf12e113f9886e9) · Son sürüm: yok · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/vibegameengine/mesh-2-hair)
- Değerlendirme (2026-12-28): aktif, son değişiklikler toplu saç ve aksesuar uyumunu kapsıyor.

## Best practices
- **Senaryo:** Maske → **Nasıl kullanılır:** Kaş kenarında kalan yeşili yakın planda kontrol edin.
- **Senaryo:** Aktarım → **Nasıl kullanılır:** Önce küçük bir Alembic örneğinde ölçek ve kök konumlarını doğrulayın.
- **Senaryo:** Oyun → **Nasıl kullanılır:** Aynı kamerada teller ve kartlarla kare süresini karşılaştırın.

## Alternatifler
- **Blender Hair Curves** — saçları elle şekillendirmek için.
- **Maya XGen** — Maya içindeki karakter üretimi için.

## Karar özeti
- ✅ **Kullan:** Maskeli bir GLB büstten düzenlenebilir saç çıkarmak istiyorsan.
- ❌ **Kullanma:** Hazırlıksız portreleri otomatik dönüştürmek zorundaysan.
