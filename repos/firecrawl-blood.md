# firecrawl-blood — Web sayfalarını ve belgeleri yerelde Markdown’a çeviren, ajanlara MCP üzerinden araç sunan deneysel Firecrawl istemcisi

**Repo:** https://github.com/firecrawl/firecrawl-blood · **Dil:** Blood + Python (test ve ölçüm betikleri) · **Lisans:** AGPL-3.0

## Ne işe yarar?

Firecrawl Blood, bir adresi okuyup ana metni Markdown olarak çıkaran ve bağlantıları izleyerek dokümantasyon arşivi oluşturabilen bir komut satırı aracı. Aynı işlemleri bir yapay zekâ ajanına da açabiliyor. Örneğin bir kütüphanenin kurulum sayfasını, sürüm notlarını ve PDF kılavuzunu aynı araştırmada kullanabilirsin. Hangi sayfaların taranacağına sen karar veriyorsun. İçeriği yorumlamak ve kaynakları karşılaştırmak ise ajanına kalıyor.

24 Aralık 2026’da [kllymx/firecrawl-blood](https://github.com/kllymx/firecrawl-blood) deposunda incelediğimiz ilk sürüm **v0.3.0** idi. Apple Silicon’da yaklaşık 3 MB tutan program dört iş yapıyordu. `scrape` tek sayfayı okuyor, `map` adresleri listeliyor, `crawl` bağlantıları izliyor, `serve` yerel bir HTTP arayüzü açıyordu. Bugün iki ayrı GitHub deposunda da v0.3.0 etiketi `3c45f90`, v0.6.0 etiketi `ef95ed5` commit’ini gösteriyor. İlk rapordaki 28 yıldız kişisel depoya aitti. Firecrawl hesabındaki yıldızlarla doğrudan büyüme hesabı yapmak yanıltır.

[İki etiket arasında](https://github.com/firecrawl/firecrawl-blood/compare/v0.3.0...v0.6.0) birleştirmeler dahil 160 commit var. [Sürüm notlarına](https://github.com/firecrawl/firecrawl-blood/blob/v0.6.0/CHANGELOG.md) göre v0.3.1 ilk incelemedeki üç sorunu ele aldı. v0.4.0 ile belge okuma, MCP ve isteğe bağlı TLS 1.2 geldi. v0.5.0 yarıda kalan taramaları sürdürmeyi sağladı. v0.6.0 ise numaralı listelerin, PDF içindeki sayıların ve aynı sayfada başka bir bölüme giden bağlantıların nasıl aktarıldığını düzeltti. Bu son değişiklik, bir kılavuzdaki adım numarasını kaynak gösterirken özellikle değerli.

**İki sürümü aynı örnekte denedik.** macOS arm64 dosyalarının SHA-256 değerlerini ilgili sürümlerin sağlama listeleriyle doğruladık. Bulut kapalıyken yerel bir sunucudan Windows-1254 kodlamasını başlıkta bildiren bir sayfa sunduk. İlk sürüm “İğne ışık Şubat” metnini bozuk çıkardı ve bölüm bağlantısını düz yazıya çevirdi. v0.6.0 Türkçe karakterleri doğru okudu, bağlantının `#bolum` hedefini de korudu.

İkinci adreste sunucu, Markdown kabul ettiğini bildiren isteklere 404 döndürüyordu. Eski sürüm tek istekte kaldı ve hata sayfasının gövdesini yazdı. Yeni sürüm aynı adresi tekrar istedi ve 200 aldı. Bu, ilk rapordaki react.dev sorununun kontrollü bir benzetimiydi. Üçüncü sorun olan farklı `github.io` sitelerinin birleşmesi için Public Suffix List kullanımını ve [ayrım testini](https://github.com/firecrawl/firecrawl-blood/blob/v0.6.0/fcb_tests.blood) kaynakta doğruladık. Bu testi çalıştırmadık.

## Kullanım alanları

- **Dokümantasyon arşivi.** Önce `fcb map` ile adresleri gör. İlgili bölümü seçip `fcb crawl https://docs.firecrawl.dev/ --limit 20 --out docs` ile küçük bir örnek oluştur.
- **Ajanla araştırma.** Codex gibi bir istemcide `fcb mcp` çalıştırarak ajana sayfa okuma, bağlantı bulma, belge ayrıştırma ve toplu iş araçlarını ver.
- **Karma belge koleksiyonu.** Metin katmanı bulunan PDF’leri, Word dosyalarını, sunumları, elektronik tabloları ve EPUB kitaplarını aynı Markdown arşivinde topla.
- **Mevcut uygulamaya bağlantı.** `fcb serve --port 3002` ile 127.0.0.1 üzerinde Firecrawl v2 uçlarını dene. Uygulamanın kullandığı her yolun nerede işlendiğini ayrıca kontrol et.

## Avantajlar

- **Kurulum küçük.** Apple Silicon sürümü artık yaklaşık 8,8 MB. [Hazır dosyalar](https://github.com/firecrawl/firecrawl-blood/releases/tag/v0.6.0) macOS 15 ve üzeri ile Linux arm64 ve x86-64 için var. Yerel okuma için Blood derleyicisi veya API anahtarı gerekmiyor.
- **Tarama emeği korunuyor.** Tamamlanan sayfalar diske yazılıyor. `--resume` eksik dosyaları ve başarısız adresleri yeniden deniyor. Limiti artırarak aynı koleksiyonu genişletebiliyorsun.
- **Bulut kapsamı seçilebiliyor.** Ağ erişimini engelleyerek yaptığımız MCP araç listesi testinde `FIRECRAWL_CLOUD=off` ile on araç gördük. `search` seçildiğinde yalnızca `firecrawl_search` eklendi. Gerçek arama göndermedik.
- **Hataları takip etmek kolay.** İlk üç bildirimin yanı sıra yeni sürümdeki liste ve bağlantı düzeltmeleri de kullanıcı örneklerine dayanıyor. [Kayıtlar](https://github.com/kllymx/firecrawl-blood/issues?q=is%3Aissue+is%3Aclosed) eski depoda okunabiliyor.

## Dezavantajlar

- **Bulut varsayılan olarak açık.** `auto` modunda engellenen sayfalarda veya taranmış PDF’lerde `scrape` ve `serve` tam adresi sorgu parametreleriyle birlikte Firecrawl’a gönderebilir. `serve` bazı API isteklerini de doğrudan iletir. `crawl` ve `map` yerelde çalışır.
- **İçerik eksik kalabilir.** JavaScript çalıştırılmıyor. Başarılı bir yanıt yalnızca menü içerebilir. Yerel OCR yok. Çizgisiz PDF tablolarında değerler yanlış sütuna kayabilir. Belge doğruluğunu bağımsız ölçmedik.
- **Uyumluluk sınırlı.** Linux’ta glibc 2.34 ve üzeri, x86-64 tarafında ayrıca v3 işlemci özellikleri gerekiyor. Windows için kaynaktan derleme anlatılıyor. Windows ve Intel Mac için hazır dosya yok.
- **Bakım ve güvenlik belirsiz.** Blood henüz erken geliştirme aşamasında. TLS katmanı bağımsız denetimden geçmemiş. Varsayılan TLS 1.3, elle yazılan TLS 1.2 istemcisi isteğe bağlı. HTTP/2 desteği yok. Ürüne katmadan önce AGPL-3.0 koşullarını değerlendir.

## Repo sağlığı

- **Veri tarihi 2026-12-31:** Yıldız: **268** · Fork: **14** · Açık issue/PR: **0** · Son commit: **2026-12-30** · Son sürüm: **v0.6.0** (2026-12-30)
- Değerlendirme: **Aktif ve deneysel.** Firecrawl deposunda sekiz sürüm var. [README](https://github.com/firecrawl/firecrawl-blood/tree/v0.6.0) çalışmayı hâlâ kişisel deney olarak tanımlıyor ve desteklenen sürüm için Rust tabanlı Firecrawl Local’i gösteriyor.

[Hız karşılaştırması](https://github.com/firecrawl/firecrawl-blood/blob/v0.6.0/BENCHMARKS.md) ilk sürüme ait. Kaydedilmiş 1.478 sayfada sekiz işçiyle Blood 0,26 saniye, Rust 2,84 saniye sürmüş. Rust ayrıca 404 sayfalarını yazmış. Canlı 100 sayfada Rust 1,34 saniye, Blood 1,38 saniye ölçülmüş. Bu sonuçlardan v0.6.0’ın ilk sürümden ne kadar hızlı olduğunu çıkaramıyoruz. Hız testini tekrarlamadık. Yeni sürümü değerlendirirken süreyle birlikte eksiksiz çıkan sayfa sayısını da ölçmek gerekir.

## Best practices

- **Kesilen işler.** Aynı başlangıç adresini, klasörü ve sayfa filtrelerini koruyarak komuta `--resume` ekle. Gizli JSONL dosyası adres ve başlıkları saklıyor. İstek başlıklarını yeniden vermek gerekiyor. Güncel içerik istiyorsan yeni tarama başlat, mevcut dosyalar devam işleminde korunuyor.
- **Ajan yetkileri.** [Kılavuzdaki](https://github.com/firecrawl/firecrawl-blood/blob/v0.6.0/GUIDE.md) bulut ayarını doğrudan MCP’yi başlatan sürece ver. Anahtarsız arama hız sınırına tabi. Alexandria veri sağlayıcıları hesap gerektiriyor. Yerel arşiv için giriş yapman gerekmiyor.
- **Alıntı kalitesi.** Bir tablodaki tutarı, kurulum adımını ve bölüm bağlantısını özgün belgeyle karşılaştır. Hatalı sütun eşleşmesi bulursan o belgeyi otomatik dizine almadan önce elle incele.

## Alternatifler

- **[Scrapling](https://starsignal.wintern.dev/repos/scrapling/)** — Tarayıcıda çalışan sayfalardan belirli alanları Python seçicileriyle toplamak istediğinde değerlendir.

## Karar özeti

- ✅ **Kullan:** Herkese açık belgeleri yerelde Markdown’a çevirmek, kesilen taramaları sürdürmek veya bir ajana sınırlı okuma araçları vermek istiyorsan dene.
- ❌ **Kullanma:** JavaScript çalıştırma, yerel OCR, hatasız tablo aktarımı veya denetlenmiş bir ağ katmanı gerekiyorsa üretim akışını buna bağlama.
