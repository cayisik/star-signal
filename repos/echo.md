# Echo — Windows uygulamalarını sesli veya yazılı komutlarla yöneten masaüstü ajanı

**Repo:** https://github.com/deegolol/echo · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Echo ekranı inceleyip fare ve klavyeyle uygulamalarda işlem yapar. Örneğin bir klasördeki dosyaları düzenleyip sonuçları Excel tablosuna aktarabilir.

## Kullanım alanları
- İndirilen dosyaları türlerine göre ayırmak.
- Bir formu taslak olarak doldurmak.
- Notlardan PowerPoint sunumu hazırlamak.
- Bir web sayfasındaki tabloyu Excel’e aktarmak.

## Avantajlar
- Ses kaydını bilgisayarda metne çevirir.
- Fareyi hareket ettirince duraklar, iki kez Esc ile durur.
- Gönderme ve silme gibi işlemler için onay ister.
- Kurulum yönetici yetkisi gerektirmez.

## Dezavantajlar
- Hazır kurulum Windows 11 x64 için sunuluyor.
- API modunda komut metni ve ekran görüntüsü sağlayıcıya gider.
- Tamamen yerel mod deneysel ve en az 12 GB video belleği istiyor.
- Yanlış tıklamalar mümkün. Her sekme kapatılırken onay sorulmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **169** · Fork: **17** · Açık issue/PR: **1** · Son commit: [2026-12-23](https://github.com/deegolol/echo/commit/7b57c7d4aa9463981968cca895da0ef5b35f9e6d) · Son sürüm: [v1.0.5](https://github.com/deegolol/echo/releases/tag/v1.0.5) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/deegolol/echo)
- Değerlendirme (2026-12-27): aktif. Kurulum paketi ve model seçenekleri belgelenmiş.

## Best practices
- **Senaryo:** Dosya düzenleme → **Nasıl kullanılır:** Önce on dosyanın kopyasını ayrı bir klasörde sıralatın.
- **Senaryo:** Form doldurma → **Nasıl kullanılır:** Göndermeden önce durmasını isteyin ve alanları kontrol edin.
- **Senaryo:** API kullanımı → **Nasıl kullanılır:** Özel pencereleri kapatıp yalnızca görev için gereken ekranı açık bırakın.

## Alternatifler
- **Power Automate Desktop** — adımları önceden belirlenmiş Windows iş akışları için.
- **AutoHotkey** — sabit klavye kısayolları ve makrolar için.

## Karar özeti
- ✅ **Kullan:** Windows’ta farklı uygulamalara yayılan kısa işleri komutla yürütüp sonucu kontrol edebiliyorsan.
- ❌ **Kullanma:** Hatasız, gözetimsiz işlem gerekiyorsa veya donanımın yerel moda yetmiyor ve ekran paylaşamıyorsan.
