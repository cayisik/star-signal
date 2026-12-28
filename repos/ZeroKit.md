# ZeroKit — macOS ve iOS arayüzlerini doğrudan Metal ile çizen Swift kütüphanesi

**Repo:** https://github.com/OskarGroth/ZeroKit · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
ZeroKit arayüzü tek bir NSView veya UIView içinde GPU ile çizer. Ortak çekirdeği platforma özgü pencere ve giriş katmanlarından ayırır.

## Kullanım alanları
- Büyük günlük dosyalarını göstermek.
- Fotoğraf üzerine araç çubuğu çizmek.
- Özel kaydırıcı tasarlamak.
- Hızlı güncellenen gösterge paneli hazırlamak.

## Avantajlar
- Çizim sırasını denetleyebilirsiniz.
- Hazır bileşen örneklerini uyarlayabilirsiniz.
- Boştayken çizimi durdurabilir.
- Testler erişilebilirlik ve metin girişini de kapsar.

## Dezavantajlar
- macOS 14 veya iOS 17 altını kapsamaz.
- Metal bilgisi özel efektlerde önem kazanır.
- Kopyalanan bileşenleri ekip günceller.
- Depodaki hız ölçümleri belirli örneklere aittir.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/OskarGroth/ZeroKit/commit/dadcfa817cd9a178bb9eadd5e858d3722038f820) · Yıldız: **327** · Fork: 9 · Açık issue/PR: 0 · Son sürüm: [v1.3.0](https://github.com/OskarGroth/ZeroKit/releases/tag/v1.3.0) (2026-12-27)
- Değerlendirme (2026-12-28): aktif. Sürümle gelen Showcase uygulaması ilk değerlendirmeyi kolaylaştırıyor.

## Best practices
- **Senaryo:** Günlük görüntüleyici → **Nasıl kullanılır:** Aynı dosyada kaydırma ve yeniden boyutlandırma sürelerini ölçün.
- **Senaryo:** Özel düğme → **Nasıl kullanılır:** VoiceOver ile etiket ve odak sırasını sınayın.
- **Senaryo:** Pil → **Nasıl kullanılır:** Sabit ekranda GPU kullanımını izleyin.

## Alternatifler
- **SwiftUI** — standart ayar formları için.
- **MTKView** — yalnızca bir Metal çizim alanı gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Özel çizim gerektiren yoğun bir Apple arayüzünde kare süresini yönetmek istiyorsan.
- ❌ **Kullanma:** Önceliğin standart sistem kontrolleriyle hızlı form geliştirmekse.
