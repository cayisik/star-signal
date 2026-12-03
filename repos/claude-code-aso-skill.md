# claude-code-aso-skill — mobil uygulamalar için ASO araştırması ve metadata hazırlayan Claude araç seti

**Repo:** https://github.com/alirezarezvani/claude-code-aso-skill · **Dil:** Python · **Lisans:** MIT (repo beyanı; GitHub API lisans alanı `NOASSERTION` döndürüyor)

## Ne işe yarar?
Bu repo, iOS App Store ve Google Play için ASO (mağaza araması ve sayfa dönüşümünü iyileştirme) araştırma iş akışını Claude Code ajanları ve bir Claude skill’i olarak sunuyor. Dört uzman ajan ve dört slash komutu; anahtar kelime/rakip araştırması, mağaza metadata taslakları, lansman kontrol listeleri ve optimizasyon görevleri üretmeyi hedefliyor. Ücretsiz iTunes Search API kullanıyor; tam güncel mağaza sıralama verisi veya ücretli ASO veri kaynağı sunmuyor.

## Kullanım alanları
- Yeni iOS/Android uygulaması için ASO araştırma planı hazırlamak
- App Store ve Google Play başlık/açıklama/anahtar kelime taslakları üretmek
- iTunes Search API üzerinden rakip uygulama bilgilerini incelemek
- Lansman öncesi kontrol listesi ve takvim taslağı oluşturmak
- Claude Code’da çok aşamalı iş akışını veya Claude uygulamasında tek skill’i kullanmak

## Avantajlar
- Araştırma, metadata, strateji ve koordinasyon için ayrı ajanlar ve komutlar tanımlanmış
- Karakter sınırı kontrolü, görev listeleri ve çıktı klasör yapısı düşünülmüş
- v1.1.0 release notlarına göre Python paketi, CLI ve 50 offline test eklenmiş
- Ücretsiz iTunes Search API entegrasyonu ve örnek çıktılar mevcut
- MIT lisansı olarak beyan edilmiş; yerel olarak özelleştirilebilir

## Dezavantajlar
- README’deki “arama hacmi ±%20 doğruluk” ifadesi için yöntem/ham veri sunulmuyor; tahminleri ölçüm garantisi gibi kullanmamak gerekir
- iTunes Search API rakip ve arama görünürlüğü için sınırlı; tarihsel sıralama ya da gerçek anahtar kelime hacmi sağlamıyor
- Mağaza kuralları ve karakter limitleri değişebilir; metinleri yayın öncesi güncel konsollarda doğrulamak gerekir
- Odağı Claude Code ve Claude uygulaması; diğer ajanlara uyarlama ek iş isteyebilir
- README “production-ready” dese de son kod push’ı 25 Mayıs 2026, son release v1.1.0 ise 19 Mayıs 2026 tarihli; bakım temposu konusunda temkinli olmak gerekir
- Örnek çıktılar ve takvimler model üretimi; ülke, kategori ve gerçek mağaza verisiyle doğrulanmadan kullanılmamalı

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **477** · Fork: **54** · Açık issue/PR: **7** · Son push: 2026-05-25 · Son sürüm: **v1.1.0** (2026-05-19)
- Son commit: 19 Mayıs 2026 · Yıldız: 458 · Açık issue: 7 · Son sürüm: v1.1.0 (19 Mayıs 2026)
- Değerlendirme: **Bakım temposu belirsiz** — repo arşivlenmemiş ve GitHub sayfası yakın zamanda güncellenmiş görünse de son push Mayıs 2026. Veriler 23 Ekim 2026 tarihli GitHub API görünümünden alındı.

## Best practices
- **Senaryo:** Yeni uygulama için metadata taslağı → **Nasıl kullanılır:** Taslağı al; alanları güncel mağaza sayaçlarında doğrula ve ürün iddialarını elle teyit et.
- **Senaryo:** Rakip araştırması → **Nasıl kullanılır:** iTunes sonuçlarını tarihli, sınırlı örnek olarak kaydet; görünürlük/hacim bilgilerini bağımsız kaynaklarla karşılaştır.
- **Senaryo:** Bölgesel lansman → **Nasıl kullanılır:** Her ülke/dil için yerel anahtar kelime araştırması yaptır; çeviriyi kelime kelime uyarlama sayma.
- **Senaryo:** Claude Code kurulumu → **Nasıl kullanılır:** Ajan prompt’larını ve Python araçlarını gözden geçir; çıktıları commit etmeden önce diff ve testlerle denetle.

## Alternatifler
- AppTweak veya Sensor Tower — ücretli, daha kapsamlı ASO ve rekabet verisi gerektiğinde.
- App Store Connect ve Google Play Console — kendi uygulamanın birinci taraf performans verisini doğrulamak için.
- Manuel ASO araştırması + Claude — daha kontrollü, adım adım çalışma istediğinde.

## Karar özeti
- ✅ **Kullan:** Claude ekosisteminde ASO taslakları ve iş listeleri üretmek istiyorsan; çıktıları mağaza verileriyle doğrula.
- ❌ **Kullanma:** Kesin arama hacmi/sıralama ölçümü veya profesyonel ücretli ASO platformuna eşdeğer pazar verisi bekliyorsan.
