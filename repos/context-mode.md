# context-mode — Kodlama ajanları için araç çıktılarını yerelde indeksleyen eklenti

**Repo:** https://github.com/mksglu/context-mode · **Dil:** JavaScript · **Lisans:** Elastic License 2.0

## Ne işe yarar?
Context Mode uzun komut çıktılarını proje başına bir SQLite veritabanında tutar. Ajan, örneğin tüm test günlüğünü okumak yerine hata adını arayıp ilgili satırları alabilir.

## Kullanım alanları
- Başarısız testleri hata türüne göre saymak.
- Bir API yanıtından yalnızca değişen alanları çıkarmak.
- Aynı belgeyi farklı sorular için tekrar taramak.

## Avantajlar
- FTS5 araması kurulumdan sonra çevrimdışı çalışır.
- Code Mode ile ajan veriyi işleyip yalnızca hesapladığı sonucu yazdırabilir.
- Proje başına ayrı indeks arama kapsamını daraltır.

## Dezavantajlar
- Node.js 24.15.0 veya üzeri gerekir.
- Ham çıktılar diskte kalır. Günlüklerdeki sırlar da indekse girebilir.
- Eklentinin ölçtüğü bayt azalması toplam token maliyetindeki tasarrufu göstermez.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **44.960** · Fork: **2.960** · Açık issue/PR: **51** · Son commit: [2026-12-28](https://github.com/mksglu/context-mode/commit/7477d88f8c48c28bf9e672254bc431e60c1d8717) · Son sürüm: [v2.2.25](https://github.com/mksglu/context-mode/releases/tag/v2.2.25) (2026-12-25) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/mksglu/context-mode)
- Değerlendirme (2026-12-28): Sık güncelleniyor. Kullandığınız ajanla uyumu örnek bir oturumda ölçün.

## Best practices
- **Senaryo:** Hata ayıklama → **Nasıl kullanılır:** İlk hatayı bulup öncesindeki uyarıları da inceleyin.
- **Senaryo:** Değerlendirme → **Nasıl kullanılır:** Aynı görevi eklenti açık ve kapalıyken deneyip toplam token sayısını karşılaştırın.

## Alternatifler
- **ripgrep** — tek seferlik metin aramaları için.
- **jq** — yapısı bilinen JSON verisini süzmek için.

## Karar özeti
- ✅ **Kullan:** Ajanın aynı büyük çıktıya defalarca dönüyorsa.
- ❌ **Kullanma:** Ham çıktıların yerelde saklanması yasaksa.
