# RustXNG — Arama sonuçlarını birleştiren ve web sayfalarından metin çıkaran Rust sunucusu

**Repo:** https://github.com/RustXNG/RustXNG · **Dil:** Rust · **Lisans:** AGPL-3.0

## Ne işe yarar?
RustXNG, birden çok arama kaynağını tek sonuç listesinde birleştiren ve sayfaları okunabilir metne çeviren bir sunucudur. Kendi bilgisayarında çalışır; web arayüzü, HTTP API ve ajanlar için MCP aynı programda bulunur. API anahtarı olmadan başlar, Exa veya Tavily gibi hizmetlerin anahtarını sonradan ekleyebilirsin. Daha derin araştırma için çok sorgulu bir kip de var.

Sunucu dört farklı işi birleştirir. `/search` arama yapar, `/scrape` tek sayfayı metne çevirir, `/research` birkaç sorguyla kanıt toplar ve web arayüzü bunları insanın kullanmasına açar. MCP tarafında arama, sayfa okuma ve sayfa çıkarma yalnız okumaya yöneliktir. Ajanın istediği bir adresi serbestçe açması yerine, aynı oturumda aramayla bulunan adreslerin kullanılması daha dar bir sınır oluşturur.

Araştırma çıktısındaki "bağımsız kaynak" sayısı yararlıdır. Yine de aynı haber metnini kopyalayan altı siteyi altı ayrı kanıt sanmamalısın.

## Kullanım alanları
- Kendi ajanına web araması eklemek.
- Teknik belgelerden Markdown metin çıkarmak.
- Aynı soruyu birkaç arama kaynağında karşılaştırmak.
- Yerel belge dizininde dışarı istek göndermeden aramak.
- Python veya TypeScript uygulamasından arama yapmak.
- Bir teknik sorunun sürüm notu ve belge sayfasını aynı yanıtta toplamak.
- Kurumun kendi dizini ile açık web araması arasındaki farkı görmek.
- Sayfanın bağlantılarını ve değişmeyen içerik parmak izini kaydetmek.

## Avantajlar
- **Tek program:** arama, okuma, web arayüzü, API ve MCP birlikte.
- **Güvenli varsayılan:** yalnız yerel adreste açılır; sayfa çekerken özel ağ adreslerini reddeder.
- **Sıralama açıklanabilir:** `explain: true` puanın nereden geldiğini gösterir.
- **Yerel seçenek:** `clean` profili yalnız kendi dizinini kullanır.
- **Çok platform:** Linux, macOS, Windows ve Docker paketleri var.
- **Kurulum ajana anlatılmış:** `setup --json`, çalışan sunucuyu bulup MCP ayarı ve hangi anahtarın eksik olduğunu makinenin okuyacağı biçimde veriyor.
- **Araştırma adımları izlenebiliyor:** plan, sorgu, bulunan kaynak ve kanıt ayrı olaylar olarak akıyor; uzun süre sessiz bekleyen tek yanıttan daha kolay inceleniyor.
- **Sayfa çıktısı parça parça istenebilir:** ajan yalnız soruya uyan üç bölümü alabilir. Büyük belgeyi bütünüyle bağlama yerleştirmek zorunda kalmaz.
- **Kendi uygulaman sınırlı değil:** Python ve TypeScript paketlerinin yanında sade HTTP adresleri her dilden kullanılabilir.
- **Günlük kullanım için arayüz var:** aramayı ajan çağrısına çevirmeden önce aynı soruyu tarayıcıda deneyip sonuç sırasını görebiliyorsun; bu, bozuk kurulum ile zayıf sorguyu ayırmayı kolaylaştırıyor.

## Dezavantajlar
- **Yerel sunucu gizli arama demek değildir:** varsayılan profilde sorgun dış arama kaynaklarına gider.
- **Sayfa bölümü kaybolabilir:** "cookie" veya "ad" ile başlayan başlıklar yanlışlıkla atılabiliyor ([#281](https://github.com/RustXNG/RustXNG/issues/281)).
- **Bazı dillerde kodlama sorunu:** Japonca eski kodlamalı sayfalar dizine bozuk yazılabiliyor (#283).
- **İstek sınırı hatası:** uzun sorgu yazarken öneriler arama hakkını tüketip 429 verebiliyor (#279).
- **MCP sınırlı:** en çok 10 sonuç döner; sayfa okuma aynı oturumda bulunan adreslerle sınırlı.
- **AGPL-3.0:** değiştirilmiş sürümü ağdan sunarsan kaynak paylaşma koşullarını incelemelisin.
- **Arama sonucu yanıt değildir:** aynı kelimeyi taşıyan sayfa üst sırada çıkabilir. Kaynağı okuyup tarih ve sürümü doğrulamadan ajan yanıtına güvenme.
- **HTTP hataları iş akışını bozabilir:** öneri istekleri limiti tüketirken ana arama hata alabildiği için arayüzde yazmayı beklemek veya limiti ayarlamak gerekir.
- **Çıkarılmış Markdown eksik kalabilir:** "ad" veya "cookie" ile başlayan masum bir belge başlığı reklam sanılırsa önemli açıklama sessizce kaybolur.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.781** · Fork: **143** · Açık issue/PR: **11** · Son commit: [2026-12-30](https://github.com/RustXNG/RustXNG/commit/6d5d422a2e829cc3a1f51e1cfbe6d6f8352667e3) · Son sürüm: [v1.9.1](https://github.com/RustXNG/RustXNG/releases/tag/v1.9.1) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/RustXNG/RustXNG)
- Değerlendirme (2026-12-30): **aktif** — 18 Ekim 2026'da açıldı, sürümler ve düzeltmeler düzenli. Belgeler ve açık kayıtlar incelendi, arama kalitesi ölçülmedi.

## Best practices
- **Senaryo:** Ajan bağlantısı → **Nasıl kullanılır:** `rustxng setup` çalıştır, MCP'yi stdio ile bağla ve sonuçtaki kaynak adresini zorunlu tut.
- **Senaryo:** Belge okuma → **Nasıl kullanılır:** Önemli teknik sayfada çıkan Markdown'ı asıl sayfanın başlıklarıyla karşılaştır; eksik bölüm olabilir.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Hassas arama için `--profile clean` ve kendi dizinini kullan.
- **Senaryo:** Ağa açma → **Nasıl kullanılır:** Erişim anahtarı koy, izinli host listesini sınırla ve sürümü sabitle.
- **Senaryo:** Sorgu ayarı → **Nasıl kullanılır:** Aynı teknik soruyu genel ve alan adı sınırlı biçimde sor. İlk on kaynağın kaçının gerçekten yanıt içerdiğini ölç.
- **Senaryo:** Kaynak kontrolü → **Nasıl kullanılır:** Sonuçtaki başlığı ve alıntıyı asıl sayfada bul. Tarihi eski belgeleri ayrı işaretle; yalnız URL göstermek kanıt sayılmaz.
- **Senaryo:** Ağa alma → **Nasıl kullanılır:** Sunucuyu açmadan `127.0.0.1` ayarında sına. Sonra ters vekil, erişim anahtarı ve istek sınırını ekleyip dışarıdan yetkisiz istek gönder.
- **Senaryo:** Metin çıkarma → **Nasıl kullanılır:** İngilizce, Türkçe ve eski kodlamalı üç sayfa hazırla. Başlık sayısı ile bozuk karakterleri asıl sayfaya göre karşılaştır.
- **Senaryo:** Kaynak seçimi → **Nasıl kullanılır:** Tek bir motor hata verince aramanın durup durmadığını sına. Sonra kritik kaynağı elle kapatıp eksik yanıtın kullanıcıya açıkça bildirildiğini kontrol et; sessiz boş sonuç en zor fark edilen sorundur.

## Alternatifler

- **[firecrawl-blood](https://star-signal.winternai.workers.dev/repos/firecrawl-blood/)** — Firecrawl Local'in scrape/crawl/map/serve komutlarının Blood dilinde yeniden yazımı olan 3 MB'lık deneysel yerel kazıyıcı.
- **[scrapling](https://star-signal.winternai.workers.dev/repos/scrapling/)** — tek istekten tam ölçekli taramaya kadar her şeyi tek Python kütüphanesinde toplayan, kendini onaran seçicileri olan kazıma çerçevesi.
- **[webxtract](https://star-signal.winternai.workers.dev/repos/webxtract/)** — ham HTML’den makale metni ve üstveri çıkaran JavaScript kütüphanesi.

## Karar özeti
- ✅ **Kullan:** Ajanına veya uygulamana kendi yönettiğin arama ve sayfa okuma hizmeti vermek istiyorsan.
- ❌ **Kullanma:** Dış kaynağa hiç sorgu göndermeden tüm web'i aramak veya sayfanın eksiksiz kopyasını almak istiyorsan.
