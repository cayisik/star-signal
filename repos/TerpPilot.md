# TerpPilot — Windows uygulamalarını sesle yöneten masaüstü asistanı

**Repo:** https://github.com/OnlyTerp/TerpPilot · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
TerpPilot açık pencerelerdeki düğmeleri bulup sesli komutları uygular. Sekme değiştirme gibi kısa komutları doğrudan işler, daha uzun işler için seçtiğiniz modele başvurur.

## Kullanım alanları
- Tarayıcıda sayfayı sesle kaydırmak.
- Metin alanına yanıt dikte etmek.
- Ekrana bir süreç şeması çizdirmek.
- Bir işi başka bir yapay zekâ ajanına aktarmak.

## Avantajlar
- Basit komutlar dil modeli gerektirmez.
- Düğmeleri numarayla seçebilirsiniz.
- Arka planda çalışırken fare sizde kalır.
- Ses ve model işlemleri aynı bilgisayarda çalışabilir.

## Dezavantajlar
- Bulut modeli pencere metni ve ekran görüntüsü alabilir.
- Canlı ses modu sesi OpenAI'a gönderir.
- Yerel model yaklaşık 17 GB ek alan isteyebilir.
- Mac sürümü Apple Silicon ve macOS 26 ister. Linux sürümü önizlemedir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **676** · Fork: **87** · Açık issue/PR: **44** · Son commit: [2026-12-27](https://github.com/OnlyTerp/TerpPilot/commit/da3e47eb65b6bf54cdc3326c7e1ecb0a572d3282) · Son sürüm: [v0.4.22](https://github.com/OnlyTerp/TerpPilot/releases/tag/v0.4.22) (2026-12-25) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/OnlyTerp/TerpPilot)
- Değerlendirme (2026-12-27): aktif. En kapsamlı testler Windows 11 üzerinde.

## Best practices
- **Senaryo:** Adsız düğme → **Nasıl kullanılır:** “Show numbers” deyip hedefin numarasını söyleyin.
- **Senaryo:** Dikte → **Nasıl kullanılır:** Taslağa tıklayıp Ctrl+Alt+D tuşlarını basılı tutun.
- **Senaryo:** Gizli belge → **Nasıl kullanılır:** Yerel ses ve yerel model seçip canlı sesi kapatın.

## Alternatifler
- **Windows Voice Access** — temel Windows denetimi için.
- **Talon** — kendi sesli komut sözlüğünü oluşturmak için.

## Karar özeti
- ✅ **Kullan:** Windows'ta dikteyle uygulama kontrolünü birlikte kullanmak istiyorsan.
- ❌ **Kullanma:** Olgun Linux desteği veya her komutta aynı sonucu gerektiren otomasyon arıyorsan.
