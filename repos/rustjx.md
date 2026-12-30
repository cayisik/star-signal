# rustjx — Rust sunucusunda HTML üreten React çatısı

**Repo:** https://github.com/RustJX/rustjx · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
RustJX, sayfaları React/TSX ile, veri yüklemeyi Rust ile yazdığın bir web çatısıdır. İlk açılışta hazır HTML gönderir, sonraki geçişleri React yapar. Uygulamayı tek çalıştırılabilir dosya olarak yayımlayabilirsin. Statik sayfa üretimi, yönlendirme ve deneysel TypeScript API desteği de bulunur.

## Kullanım alanları
- Var olan Rust servisine web paneli eklemek.
- Arama motoruna açık ürün veya belge sitesi hazırlamak.
- Küçük sunucuda tek dosyayla uygulama yayımlamak.
- React arayüzünü Rust veri koduyla birleştirmek.

## Avantajlar
- **Basit dağıtım:** temel uygulama için ayrı Node sunucusu gerekmez.
- **İlk HTML hazır:** sayfa içeriği JavaScript yüklenmeden görülebilir.
- **Geliştirme döngüsü:** `cargo rustjx dev` değişince derler ve sayfayı yeniler.
- **İndirilen başlangıç paketleri doğrulanıyor;** lisans MIT.

## Dezavantajlar
- **İki dünya bilmelisin:** Rust, React ve TSX aynı projede.
- **Veri kodu çökerse 500 dönmüyor:** bağlantının yanıtsız kapandığı açık kayıtta gösteriliyor ([#129](https://github.com/RustJX/rustjx/issues/129)).
- **Windows geliştirmesinde sorun:** sunucu açıkken yeniden derleme başarısız olabiliyor ([#128](https://github.com/RustJX/rustjx/issues/128)).
- **npm tamamen bitmiyor:** ek React paketleri için ayrı kurulum gerekir.
- **Bulut komutları henüz yol haritasında;** RJX Cloud erken erişim bekleme listesinde. TypeScript API deneysel.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **374** · Fork: **30** · Açık issue/PR: **23** · Son commit: [2026-12-26](https://github.com/RustJX/rustjx/commit/b558ecf1038ef7c4748e66a3d54c21b7fe0c66ad) · Son sürüm: [v0.3.2](https://github.com/RustJX/rustjx/releases/tag/v0.3.2) (2026-12-22) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/RustJX/rustjx)
- Değerlendirme (2026-12-30): **aktif, erken sürüm** — 6 Aralık 2026'da açıldı, 0.3.2 yayımlandı, son değişiklik 26 Aralık. Belgeler ve kayıtlar incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** İlk sayfa → **Nasıl kullanılır:** JavaScript'i kapat, ürün adı ve fiyatının HTML'de göründüğünü kontrol et.
- **Senaryo:** Hata dayanıklılığı → **Nasıl kullanılır:** Veri yüklemede `panic!` yerine hata sonucu dön ve ters vekil sunucuda boş yanıtı izle.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Derlenen dosyayı temiz makinede çalıştır; görselleri, yönlendirmeyi ve geri dönüşü dene.

## Alternatifler
- **Next.js** — React ekibi daha geniş paket ve barındırma desteği istiyorsa.
- **Leptos** — Arayüzü de Rust ile yazacaksan.
- **Axum + basit HTML** — Az sayıda sayfada React gerekmiyorsa.

## Karar özeti
- ✅ **Kullan:** Rust veri katmanını React arayüzüyle tek programda sunmak ve genç çatının değişmesini kaldırmak istiyorsan.
- ❌ **Kullanma:** Windows'ta sorunsuz geliştirme, geniş eklenti ekosistemi veya kararlı uzun vadeli API gerekiyorsa.
