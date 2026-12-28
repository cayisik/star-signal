# PaperDraw — LaTeX makaleleri için şekil ve tablo hazırlayan ajan iş akışı

**Repo:** https://github.com/xzx34/PaperDraw · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
PaperDraw ilk şekil için dört bağımsız taslak hazırlatır. Yazar birini seçer ve düzeltmeleri yönlendirir. Seçilen tasarım kontrol edilip makaleye eklenir.

## Kullanım alanları
- Yöntemi tek bir şemada anlatmak.
- Deney sonuçlarını grafiğe dökmek.
- Az sayıda ölçümü tabloda sunmak.
- Ek bölümündeki görselleri düzenlemek.

## Avantajlar
- Claude Code ve Codex arayüzleri hazırdır.
- İlk şeklin renkleri diğer grafiklere taşınır.
- Çizim ve kontrol ayrı çağrılarda yürütülür.
- Yazar görsel tercihleri değiştirebilir.

## Dezavantajlar
- Birden fazla taslak model kullanımını artırır.
- Yöntem ve sonuçlar büyük ölçüde hazır olmalıdır.
- Python 3.10+, Chrome veya Chromium ve bir LaTeX derleyicisi gerekir.
- Tek kontrol turu sayısal hataları kaçırabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.289** · Fork: **71** · Açık issue/PR: **1** · Son commit: [2026-12-23](https://github.com/xzx34/PaperDraw/commit/a35dad39ad33a7f6e1b14fcfeea69d45e2c4a09d) · Son sürüm: [v1.1](https://github.com/xzx34/PaperDraw/releases/tag/v1.1) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/xzx34/PaperDraw)
- Değerlendirme (2026-12-28): aktif. v1.1 sürümü yayımlandı.

## Best practices
- **Senaryo:** İlk şekil → **Nasıl kullanılır:** Dört taslağı makalenin gerçek sütun genişliğinde karşılaştırın.
- **Senaryo:** Deney → **Nasıl kullanılır:** Eksen birimlerini ve en iyi sonuçları kaynak tabloyla doğrulayın.
- **Senaryo:** Teslim → **Nasıl kullanılır:** Son PDF içinde şekil numaralarını ve atıfları kontrol edin.

## Alternatifler
- **PGFPlots** — LaTeX içinde elle tanımlanmış grafikler için.
- **Matplotlib** — aynı grafiği değişen verilerle tekrar üretmek için.

## Karar özeti
- ✅ **Kullan:** Makalenin görsellerini birlikte planlayıp taslaklar arasından seçim yapmak istiyorsan.
- ❌ **Kullanma:** Tek bir grafiği model çağrısı olmadan üretmek istiyorsan.
