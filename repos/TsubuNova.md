# TsubuNova — Tarayıcıda çevrimdışı 3B oyun efektleri tasarlayan editör

**Repo:** https://github.com/HarukiExplorer/TsubuNova · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
TsubuNova parçacıkları ve hareketli gölgelendiricileri birleştirir. Efekti farklı açılardan inceleyip oyun motoruna aktarabilir veya kareleri şeffaf PNG atlasında toplayabilirsiniz.

## Kullanım alanları
- Bir büyünün çarpma anını ağır çekimde incelemek.
- 2B oyun için duman animasyonu hazırlamak.

## Avantajlar
- 88 hazır birleşim düzenlenebilir. Temel düzenleme API anahtarı istemez.
- Unreal, Unity ve Godot için paketler üretir.

## Dezavantajlar
- Motor paketleri ve PNG atlası için yerel sürüm gerekir. Editör WebGL 2 ister.
- Tekrar ve video 30 saniyeyle sınırlıdır. PNG atlasında bakış açısı sabittir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **490** · Fork: **48** · Açık issue/PR: **2** · Son commit: [2026-12-26](https://github.com/HarukiExplorer/TsubuNova/commit/52c2360857e164c4d931556f3a893ff9c561864d) · Son sürüm: [v5.1.0](https://github.com/HarukiExplorer/TsubuNova/releases/tag/v5.1.0) (2026-12-26) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/HarukiExplorer/TsubuNova)
- Değerlendirme (2026-12-28): v5.1.0 tekrar ve ses araçlarını genişletiyor.

## Best practices
- **Senaryo:** Çarpışma → **Nasıl kullanılır:** Shot replay içindeki girdi JSON dosyasını projeden ayrı saklayın.
- **Senaryo:** Motor testi → **Nasıl kullanılır:** Uyumluluk kontrolünün ardından örnek sahneyi hedef motorda oynatın.

## Alternatifler
- **Unity VFX Graph** — Unity içinde doğrudan düzenleme için.
- **Niagara** — Unreal sahnesinde efekt geliştirmek için.

## Karar özeti
- ✅ **Kullan:** Aynı efekti birkaç motorda deneyeceksen.
- ❌ **Kullanma:** Yalnızca web demosuyla motor paketi üretmen gerekiyorsa.
