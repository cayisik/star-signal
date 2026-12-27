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
- Son commit: [2026-12-27](https://github.com/OnlyTerp/TerpPilot/commit/a482748176e691bb727a7886c1974471ef922bd9) · Yıldız: **646** · Fork: 84 · Açık issue/PR: 29 · Son sürüm: [v0.4.22](https://github.com/OnlyTerp/TerpPilot/releases/tag/v0.4.22) (2026-12-25)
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
