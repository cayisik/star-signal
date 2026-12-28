# rustjx — Rust sunucusunda HTML üreten React çatısı

**Repo:** https://github.com/RustJX/rustjx · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
RustJX sayfa ve düzenleri TSX ile tanımlar, veriyi Rust ile yükler. İlk istekte HTML döner ve sonraki gezinmeyi tarayıcıda React yönetir.

## Kullanım alanları
- Ürün sayfalarını fiyat bilgisiyle sunmak.
- Rust servislerine yönetim paneli eklemek.
- Ortak sayfa düzeniyle belge sitesi kurmak.

## Avantajlar
- Uygulama tek çalıştırılabilir dosya olarak dağıtılabilir.
- CLI başlangıç paketlerinin sağlama toplamlarını doğrular.
- Geliştirme modu değişikliklerde sunucuyu ve sayfayı yeniler.

## Dezavantajlar
- Rust ve TSX bilgisi gerekir.
- İlk kurulum esbuild ve React paketlerini indirir.
- Ek npm bağımlılıklarını ayrıca kurmak gerekir.
- TypeScript API işleyicileri deneysel aşamada.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **364** · Fork: **29** · Açık issue/PR: **21** · Son commit: [2026-12-26](https://github.com/RustJX/rustjx/commit/b558ecf1038ef7c4748e66a3d54c21b7fe0c66ad) · Son sürüm: [v0.3.2](https://github.com/RustJX/rustjx/releases/tag/v0.3.2) (2026-12-22) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/RustJX/rustjx)
- Değerlendirme (2026-12-28): Aktif. Deneysel uç noktaları sürüm yükseltirken yeniden sınayın.

## Best practices
- **Senaryo:** İlk yükleme → **Nasıl kullanılır:** JavaScript kapalıyken ürün adını ve fiyatını kontrol edin.
- **Senaryo:** Yönlendirme → **Nasıl kullanılır:** Eski adreslerde sorgu parametrelerinin korunduğunu doğrulayın.
- **Senaryo:** Dağıtım → **Nasıl kullanılır:** Derlenen dosyayı temiz bir hedef ortamda çalıştırıp statik varlıkları kontrol edin.

## Alternatifler
- **Next.js** — TypeScript ağırlıklı ekipler için.
- **Leptos** — arayüzü de Rust ile yazmak için.

## Karar özeti
- ✅ **Kullan:** Rust veri katmanını React sayfalarıyla tek dosyada dağıtmak istiyorsan.
- ❌ **Kullanma:** Ekibin yalnızca JavaScript araçlarını destekliyorsa.
