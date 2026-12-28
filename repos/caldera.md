# Caldera — Tek bir hamam görselinden üretilmiş 24 Blender malzemesi

**Repo:** https://github.com/gokayfem/caldera · **Dil:** GLSL · **Lisans:** MIT

## Ne işe yarar?
Caldera, dövme bakırdan hasıra kadar 24 yüzeyin kaynak görseldeki yerini gösterir. Her yüzey için altı doku haritasını inceleyebilir ve ışık değiştiğinde malzemenin nasıl göründüğünü deneyebilirsiniz.

## Kullanım alanları
- Blender’da bir iç mekân için birbiriyle uyumlu yüzeyler seçmek.
- Bakırdaki çekiç izlerinin ışığı nasıl dağıttığını göstermek.
- Tekrarlanan dokularda birleşim çizgilerini incelemek.

## Avantajlar
- Çevrimdışı HTML dosyası sahne üzerinden malzeme seçmenizi sağlar.
- Relight içinde kabartma ve pürüzlülük ayrı ayarlanır.
- Ham kırpımları GLSL koduyla karşılaştırarak desenin nasıl kurulduğunu görebilirsiniz.

## Dezavantajlar
- Kaynak görsel yapay zekâ üretimi. Yüzey özellikleri fiziksel ölçüme dayanmıyor.
- Tarayıcı sıkıştırılmış önizlemeler kullanır.
- Seçki tek bir mekânın malzemeleriyle sınırlı.
- Yeni yüzeyler için bölge seçimi ve malzemeye özgü kod gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **129** · Fork: **10** · Açık issue/PR: **0** · Son commit: [2026-12-20](https://github.com/gokayfem/caldera/commit/fdb4531883a0b3e6bc83e0d16bfedba756676626) · Son sürüm: [v1.0.0](https://github.com/gokayfem/caldera/releases/tag/v1.0.0) (2026-12-20) · Son push: 2026-12-20 · Arşiv: hayır · [GitHub](https://github.com/gokayfem/caldera)
- Değerlendirme (2026-12-27): aktif, ilk sürümde 144 harita mevcut.

## Best practices
- **Senaryo:** Malzeme seçimi → **Nasıl kullanılır:** Scene’de bakırı seçin ve Relight’ta ışığı yandan verin.
- **Senaryo:** Son render → **Nasıl kullanılır:** Blender paketindeki tam çözünürlüklü PNG dosyalarını kullanın.
- **Senaryo:** Döşeme testi → **Nasıl kullanılır:** Dokuyu geniş bir düzlemde dört kez tekrarlayıp kenarları kontrol edin.

## Alternatifler
- **Poly Haven** — Daha geniş bir taranmış yüzey arşivi için.
- **Substance 3D Designer** — Düğüm tabanlı bir editörde kendi malzemelerinizi kurmak için.

## Karar özeti
- ✅ **Kullan:** Blender sahnen için uyumlu yüzeyler arıyorsan veya GLSL ile doku üretimini öğreniyorsan.
- ❌ **Kullanma:** Belirli bir gerçek ürünün ölçülmüş yüzey verilerine ihtiyacın varsa.
