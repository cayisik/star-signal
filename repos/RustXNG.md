# RustXNG — Arama sonuçlarını birleştiren ve web sayfalarından metin çıkaran Rust sunucusu

**Repo:** https://github.com/RustXNG/RustXNG · **Dil:** Rust · **Lisans:** AGPL-3.0

## Ne işe yarar?
RustXNG birden fazla kaynaktan sonuçları sıralar. Seçtiğiniz sayfanın metnini, bağlantılarını ve üst verilerini aynı sunucudan alabilirsiniz.

## Kullanım alanları
- Teknik belgelerde örnek aramak.
- Bir okuma listesi için Markdown üretmek.
- Bir asistana MCP üzerinden kaynak okutmak.

## Avantajlar
- Web arayüzü, HTTP API ve MCP tek çalıştırılabilir dosyada gelir.
- Başlangıç için API anahtarı gerekmez.
- MCP aramasında puanın bileşenlerini görebilirsiniz.

## Dezavantajlar
- Dış kaynaklar sorgularınızı görebilir.
- MCP araması en fazla on sonuç verir.
- MCP’de `read_page` aynı oturumdaki arama sonuçlarıyla sınırlıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.758** · Fork: **138** · Açık issue/PR: **2** · Son commit: [2026-12-28](https://github.com/RustXNG/RustXNG/commit/3f9d24b80c979967372dc741515a6e62b41b082e) · Son sürüm: [v1.7.0](https://github.com/RustXNG/RustXNG/releases/tag/v1.7.0) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/RustXNG/RustXNG)
- Değerlendirme (2026-12-28): Aktif. [Eski depo](https://github.com/sahenjp/RustXNG-old) arşivlendi ve geliştirme buraya taşındı.

## Best practices
- **Senaryo:** Sıralama → **Nasıl kullanılır:** Aynı sorguda `explain: true` ile ilk üç sonucu karşılaştırın.
- **Senaryo:** Uzun belge → **Nasıl kullanılır:** İlgili bölümleri seçmek için `read_page` çağrısına bir sorgu ekleyin.
- **Senaryo:** Kaynak kontrolü → **Nasıl kullanılır:** Markdown ile bağlantıları birlikte alın ve alıntıyı özgün sayfada doğrulayın.

## Alternatifler
- **SearXNG** — tarayıcıda çok kaynaklı arama için.
- **Trafilatura** — bilinen adreslerden makale metni çıkarmak için.
- **Meilisearch** — kendi belge dizininizi sorgulamak için.

## Karar özeti
- ✅ **Kullan:** Aramayı ve sayfa okumayı kendi sunucunda birleştirmek istiyorsan.
- ❌ **Kullanma:** MCP üzerinden tek sorguda yüzlerce sonuç gerekiyorsa.
