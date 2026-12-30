# claude-code-aso-skill — mobil uygulamalar için ASO araştırması ve metadata hazırlayan Claude araç seti

**Repo:** https://github.com/alirezarezvani/claude-code-aso-skill · **Dil:** Python · **Lisans:** MIT (repo beyanı; GitHub API lisans alanı `NOASSERTION` döndürüyor)

## Ne işe yarar?
Bu repo, iOS App Store ve Google Play için ASO (mağaza araması ve sayfa dönüşümünü iyileştirme) araştırma iş akışını Claude Code ajanları ve bir Claude skill’i olarak sunuyor. Dört uzman ajan ve dört slash komutu; anahtar kelime/rakip araştırması, mağaza metadata taslakları, lansman kontrol listeleri ve optimizasyon görevleri üretmeyi hedefliyor. Ücretsiz iTunes Search API kullanıyor; tam güncel mağaza sıralama verisi veya ücretli ASO veri kaynağı sunmuyor.

**Kurulum notu.** [pyproject.toml](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.9`.

**Depo yapısı.** [İncelenen sürümde](https://github.com/alirezarezvani/claude-code-aso-skill/tree/94148561f173a917b45f8fd125e3025fa25cba85) GitHub tarafından listelenen 104 dosyanın 8 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `.github/` (25), `.claude/` (18) ve `app-store-optimization/` (16). `.github/` altında en sık görülen uzantıların dağılımı 19 `.yml` ve 5 `.md`. Test adlandırmasına uyan 13 kaynak dosyası arasında [tests/__init__.py](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/tests/__init__.py) ve [tests/conftest.py](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/tests/conftest.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 11 iş akışı tanımı var. [.github/workflows/claude.yml](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/.github/workflows/claude.yml) ve [.github/workflows/labels.yml](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/.github/workflows/labels.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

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
- **Veri tarihi 2026-12-22:** Yıldız: **480** · Fork: **55** · Açık issue/PR: **8** · Son commit: **2026-05-19** · Son sürüm: **v1.1.0** (2026-05-19) · Son push: 2026-05-25 · Arşiv: hayır
- Değerlendirme (2026-12-22): **durgun** — son commit 2026-05-19, son push 2026-05-25; yaklaşık 7 aydır yeni commit veya sürüm yok.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/alirezarezvani/claude-code-aso-skill/commits/94148561f173a917b45f8fd125e3025fa25cba85/) 2025-11-07 ile 2026-05-19 arasındaki 5 ayrı güne dağılıyor. Bunların 10 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-05-19 · 3c3b03b](https://github.com/alirezarezvani/claude-code-aso-skill/commit/3c3b03bd7af2aa525039015685102cf962c1de3f) — 15 dosyada 759 satır eklenmiş, 498 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `app-store-optimization/lib/scraper.py` ve `aso_skill/webfetch_prompts.py`.

- [2026-05-19 · 86adffe](https://github.com/alirezarezvani/claude-code-aso-skill/commit/86adffe6e56b6b298b580b7ce8fb24b16cdd1d22) — 1 dosyada 72 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `CLAUDE.md`.

- [2026-05-19 · 4e3cb48](https://github.com/alirezarezvani/claude-code-aso-skill/commit/4e3cb48cda63c489ce07a0db4ecf11dfbebe71eb) — 2 dosyada 7 satır eklenmiş, 6 satır silinmiş. Değişen dosyalar — `pyproject.toml` ve `.github/workflows/python-quality.yml`.

## Best practices
- **Senaryo:** Yeni uygulama için metadata taslağı → **Nasıl kullanılır:** Taslağı al; alanları güncel mağaza sayaçlarında doğrula ve ürün iddialarını elle teyit et.
- **Senaryo:** Rakip araştırması → **Nasıl kullanılır:** iTunes sonuçlarını tarihli, sınırlı örnek olarak kaydet; görünürlük/hacim bilgilerini bağımsız kaynaklarla karşılaştır.
- **Senaryo:** Bölgesel lansman → **Nasıl kullanılır:** Her ülke/dil için yerel anahtar kelime araştırması yaptır; çeviriyi kelime kelime uyarlama sayma.
- **Senaryo:** Claude Code kurulumu → **Nasıl kullanılır:** Ajan prompt’larını ve Python araçlarını gözden geçir; çıktıları commit etmeden önce diff ve testlerle denetle.

**Uygulama örneği.** İki ülke için aynı özelliğin yerel arama ifadesini ve uygulamada görünen karşılığını yan yana yazın. Önerilen sözcüğü gerçek ürün ekranında bulamıyorsanız açıklamaya eklemeyin. Başlık uzunluğunu çeviri sonrasında yeniden ölçün. Ülke, dil ve ölçüm tarihi farklı olan sıralamaları tek bir değişimin sonucu gibi yorumlamayın.

İlgili kaynak — [app-store-optimization/HOW_TO_USE.md](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/app-store-optimization/HOW_TO_USE.md).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [.claude/INSTALL.md](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/.claude/INSTALL.md), [.github/CONTRIBUTING.md](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/.github/CONTRIBUTING.md) ve [.github/SECURITY.md](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/.github/SECURITY.md).

## Alternatifler
- AppTweak veya Sensor Tower — ücretli, daha kapsamlı ASO ve rekabet verisi gerektiğinde.
- App Store Connect ve Google Play Console — kendi uygulamanın birinci taraf performans verisini doğrulamak için.
- Manuel ASO araştırması + Claude — daha kontrollü, adım adım çalışma istediğinde.

## Karar özeti
- ✅ **Kullan:** Claude ekosisteminde ASO taslakları ve iş listeleri üretmek istiyorsan; çıktıları mağaza verileriyle doğrula.
- ❌ **Kullanma:** Kesin arama hacmi/sıralama ölçümü veya profesyonel ücretli ASO platformuna eşdeğer pazar verisi bekliyorsan.
