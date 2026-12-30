# RustXNG — Arama sonuçlarını birleştiren ve web sayfalarından metin çıkaran Rust sunucusu

**Repo:** https://github.com/RustXNG/RustXNG · **Dil:** Rust · **Lisans:** AGPL-3.0

## Ne işe yarar?
RustXNG, birden çok arama kaynağını tek sonuç listesinde birleştiren ve sayfaları okunabilir metne çeviren bir sunucudur. Kendi bilgisayarında çalışır; web arayüzü, HTTP API ve ajanlar için MCP aynı programda bulunur. API anahtarı olmadan başlar, Exa veya Tavily gibi hizmetlerin anahtarını sonradan ekleyebilirsin. Daha derin araştırma için çok sorgulu bir kip de var.

## Kullanım alanları
- Kendi ajanına web araması eklemek.
- Teknik belgelerden Markdown metin çıkarmak.
- Aynı soruyu birkaç arama kaynağında karşılaştırmak.
- Yerel belge dizininde dışarı istek göndermeden aramak.
- Python veya TypeScript uygulamasından arama yapmak.

## Avantajlar
- **Tek program:** arama, okuma, web arayüzü, API ve MCP birlikte.
- **Güvenli varsayılan:** yalnız yerel adreste açılır; sayfa çekerken özel ağ adreslerini reddeder.
- **Sıralama açıklanabilir:** `explain: true` puanın nereden geldiğini gösterir.
- **Yerel seçenek:** `clean` profili yalnız kendi dizinini kullanır.
- **Çok platform:** Linux, macOS, Windows ve Docker paketleri var.

## Dezavantajlar
- **Yerel sunucu gizli arama demek değildir:** varsayılan profilde sorgun dış arama kaynaklarına gider.
- **Sayfa bölümü kaybolabilir:** "cookie" veya "ad" ile başlayan başlıklar yanlışlıkla atılabiliyor ([#281](https://github.com/RustXNG/RustXNG/issues/281)).
- **Bazı dillerde kodlama sorunu:** Japonca eski kodlamalı sayfalar dizine bozuk yazılabiliyor (#283).
- **İstek sınırı hatası:** uzun sorgu yazarken öneriler arama hakkını tüketip 429 verebiliyor (#279).
- **MCP sınırlı:** en çok 10 sonuç döner; sayfa okuma aynı oturumda bulunan adreslerle sınırlı.
- **AGPL-3.0:** değiştirilmiş sürümü ağdan sunarsan kaynak paylaşma koşullarını incelemelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.781** · Fork: **143** · Açık issue/PR: **11** · Son commit: [2026-12-30](https://github.com/RustXNG/RustXNG/commit/6d5d422a2e829cc3a1f51e1cfbe6d6f8352667e3) · Son sürüm: [v1.9.1](https://github.com/RustXNG/RustXNG/releases/tag/v1.9.1) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/RustXNG/RustXNG)
- Değerlendirme (2026-12-30): **aktif** — 18 Ekim 2026'da açıldı, sürümler ve düzeltmeler düzenli. Belgeler ve açık kayıtlar incelendi, arama kalitesi ölçülmedi.

## Best practices
- **Senaryo:** Ajan bağlantısı → **Nasıl kullanılır:** `rustxng setup` çalıştır, MCP'yi stdio ile bağla ve sonuçtaki kaynak adresini zorunlu tut.
- **Senaryo:** Belge okuma → **Nasıl kullanılır:** Önemli teknik sayfada çıkan Markdown'ı asıl sayfanın başlıklarıyla karşılaştır; eksik bölüm olabilir.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Hassas arama için `--profile clean` ve kendi dizinini kullan.
- **Senaryo:** Ağa açma → **Nasıl kullanılır:** Erişim anahtarı koy, izinli host listesini sınırla ve sürümü sabitle.

## Alternatifler
- **SearXNG** — Daha uzun geçmişli, tarayıcı odaklı bir meta arama istiyorsan.
- **Trafilatura** — Adresini bildiğin sayfadan yalnız metin çıkaracaksan.
- **Meilisearch** — Web'i değil kendi içeriğini aratacaksan.

## Karar özeti
- ✅ **Kullan:** Ajanına veya uygulamana kendi yönettiğin arama ve sayfa okuma hizmeti vermek istiyorsan.
- ❌ **Kullanma:** Dış kaynağa hiç sorgu göndermeden tüm web'i aramak veya sayfanın eksiksiz kopyasını almak istiyorsan.
