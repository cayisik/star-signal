# ProcThreeTree — Tarayıcıda düzenlenebilir ağaçlar ve orman sahneleri üreten TreeGen Studio

**Repo:** https://github.com/SamG-Coder/ProcThreeTree · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
TreeGen Studio ağacın yaşını, boyunu ve dallanmasını bir tarifte saklar. Aynı ağacı farklı yaşlarda üretip bir araziye yerleştirebilir veya oyun motoruna aktarabilirsiniz.

## Kullanım alanları
- Bir patikanın çevresine bitki örtüsü eklemek.
- Yakın plan için dalları elle çizmek.
- Uzak ağaçlar için sprite üretmek.

## Avantajlar
- Geometri ve dokular yerelde üretilir. Çevrimdışı sürüm de var.
- Kabuk ve yaprak dokularını doğrudan model üzerinde boyayabilirsiniz.
- GLB ve FBX dahil çeşitli biçimlerde dışa aktarım sunar.

## Dezavantajlar
- WebGL2 destekli tarayıcı gerekir.
- Kaynaktan çalıştırmak için Node.js 22.12+ veya 24 gerekir.
- Kütüphane araması çevrilmiş adlarla çalışmayabilir. Özgün adları ve bilimsel adları kullanır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **2.082** · Fork: **287** · Açık issue/PR: **1** · Son commit: [2026-12-28](https://github.com/SamG-Coder/ProcThreeTree/commit/bbe13c79278018be4f96082447a7b3b89479cad7) · Son sürüm: [v2.30.2](https://github.com/SamG-Coder/ProcThreeTree/releases/tag/v2.30.2) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/SamG-Coder/ProcThreeTree)
- Değerlendirme (2026-12-28): Sürüm ve son değişiklik aynı gün yayımlanmış. Projeyle birlikte kullanılan sürümü kaydedin.

## Best practices
- **Senaryo:** Orman → **Nasıl kullanılır:** Önce tek ağacın ayrıntı seviyelerini hedef cihazda sınayın.
- **Senaryo:** Revizyon → **Nasıl kullanılır:** Dışa aktardığınız modelin yanında düzenlenebilir tarifi de saklayın.

## Alternatifler
- **SpeedTree** — oyunlar için özel bitki üretim araçları arayanlara.
- **Blender Geometry Nodes** — bitki kurallarını Blender içinde kurmak için.

## Karar özeti
- ✅ **Kullan:** Aynı türün farklı görünümlerini hızlıca üretmek istiyorsan.
- ❌ **Kullanma:** WebGL2 kullanamıyorsan veya bilimsel büyüme simülasyonu gerekiyorsa.
