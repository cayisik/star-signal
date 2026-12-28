# UiUi — UIKit’in arayüz modelini dört platforma taşıyan C++20 çatısı

**Repo:** https://github.com/ktiays/UiUi · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
UiUi ile iOS, macOS, Android ve web için ortak bir C++ arayüzü yazabilirsiniz. Görünümleri ve denetleyicileri UIKit’e benzer biçimde düzenlersiniz. IPR katmanları GPU üzerinde çizer.

## Kullanım alanları
- Ortak bir ayarlar ekranı geliştirmek.
- Kaydırma ve sürükleme davranışlarını sınamak.
- Bölünmüş görünümlü gezinme tasarlamak.
- Cam efektlerini farklı cihazlarda karşılaştırmak.

## Avantajlar
- KitGallery aynı arayüzü dört hedefte gösterir.
- Hareket tanıyıcıları arasında öncelik tanımlanabilir.
- Yay animasyonları ve esnek kaydırma hazır gelir.
- Dynamic Type ile yazı boyutu değişiklikleri işlenebilir.

## Dezavantajlar
- C++20 araç zinciri gerekir.
- İlk yapılandırma varsayılan olarak IPR’ı indirir.
- Her platformun derleme ortamı ayrıca kurulmalıdır.
- GitHub’da paketlenmiş sürüm yok.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **528** · Fork: **30** · Açık issue/PR: **1** · Son commit: [2026-12-23](https://github.com/ktiays/UiUi/commit/02fb4205e49ebdb05eb595f1b6b293a667ec7e55) · Son sürüm: yok · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/ktiays/UiUi)
- Değerlendirme (2026-12-27): aktif. Sürüm seçerken KitGallery üzerinde doğruladığınız commit’i sabitleyin.

## Best practices
- **Senaryo:** İlk ekran → **Nasıl kullanılır:** KitGallery içindeki bir anahtarı iki hedefte çalıştırın.
- **Senaryo:** Dokunma → **Nasıl kullanılır:** Kaydırılabilir liste içindeki sürükleme hareketinin önceliğini sınayın.
- **Senaryo:** Web → **Nasıl kullanılır:** Aynı bulanıklık efektini WebGPU ve WebGL 2 ile ölçün.

## Alternatifler
- **Qt Quick** — QML ile masaüstü arayüzleri geliştirmek için.
- **SwiftUI** — yalnızca Apple platformlarında Swift kullanmak için.

## Karar özeti
- ✅ **Kullan:** C++ ekibin UIKit tarzı etkileşimleri Android ve web ile paylaşmak istiyorsa.
- ❌ **Kullanma:** Sürümlenmiş bir SDK veya hazır Windows hedefi gerekiyorsa.
