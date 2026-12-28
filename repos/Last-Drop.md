# Last-Drop — tuvalet sonrası son damlanın neden kaldığını 1.000 sanal erkek üzerinde akışkan benzetimiyle gösteren, yama + oyun + gerileme testleri içeren eğlencelik fizik şakası

**Repo:** https://github.com/1kleos1/Last-Drop · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Tuvalet sonrası damlamanın ("last drop") neden silkeleyince geçmediğini, U biçimindeki borudaki (üretra kıvrımı) birikinti üzerinden akışkan benzetimi (fluid simulation) ve 1.000 sanal erkekle gösteren bir mizah+fizik projesidir. C++ çözücü sekiz salla­manın 867 erkeği ıslak bıraktığını, havlu/benzeri iki süpürmenin (solver'daki "sweep") 347'ye indirdiğini hesaplar; 40° öne eğilme ("Gentleman") 11'e kadar düşürür. Aynı kod tarayıcı oyunu, günlük adam meydan okuması, kısa film ve boxer (külot) gerileme testleri olarak sunulur.

## Kullanım alanları
- Eğlence/viral paylaşım: tarayıcıda oyna, hangi tipten olduğunu öğren ("I am The Shaker"), günlük tek deneme meydan okumasını paylaş
- Derslik fizik örneği: U-boruda yerçekimi tuzağı, basınç ve başlangıç konumunun sonucu nasıl belirlediği
- Komik ama ciddi tıbbi yönlendirme: süpürmenin gerçek adı üretral sağma (urethral milking), NHS/NICE kaynaklarıyla verilir
- Açık veriyle oynama: her sanal sefer `data/` içinde, 20.754 benzetimlik `study` çıktısını kendi koşturma
- Terminalde hızlı deneme: `./lastdrop --shake 100`, `--sweep 2 --shake 3`, `--type gentleman`, `--man 42 --sweep 1`
- Savcı/denetim alıştırması: oyun ve çalışmanın aynı cevabı verdiği parite testi (`node tests/parity.mjs`)

## Avantajlar
- Dürüst sınırlar: gerçek erkek denemesi yok, boru sert/açık varsayımı, kalabalık tahminleri ve "%87 ıslak yaygınlık değildir" uyarısı README'de açıkça yazıyor
- Sayılar denetlenebilir: `python3 -m unittest discover tests -v` boxer testleri ve sayfa sayılarını, `./study out` ~10 dakikada 20.754 simülasyonu yeniden üretir
- Gerçek tıbbi çapa: NHS RDaSH tek sayfalık teknik, NICE QS45 kalite beyanı ve 1997'de 49 erkeklik pelvik taban denemesi kaynakça ile veriliyor
- Kurulum pratikte yok: oyun GitHub Pages'te, çözücü için C++17 derleyici yeterli (Windows'ta WSL öneriliyor)
- MIT lisanslı kod; yazı tipleri de kendi açık lisansları altında ayrı belirtilmiş, tüm veriler ve film repoda
- 392 yıldız, 5 günde tek kişi olmasına rağmen yüksek etki (X'te bir günden biraz fazla sürede 14 milyon görüntülenme iddiası)

## Dezavantajlar
- GitHub lisans algısı NOASSERTION: LICENSE dosyası MIT olsa da GitHub bunu MIT olarak tanımıyor; yazı tipleri/medya lisansları ayrıca kontrol ister
- Tek geliştirici, 1 fork: 22 Aralık'ta açıldı, 25 Aralık'ta son commit; tempo ve bakım tek kişiye bağlı, sürüm etiketi hiç yok
- Tıbbi tavsiye değildir: kendi beyanı "fizik şakası, gerçek fizik" — eğilme/servis hareketi insan denemesi olmadan öneriliyor, semptomlar için doktora yönlendirme şart
- Model kaba: boru her zaman açık ve sert, sallama genliği en çok %20 varsayımı, kas gücü dağılımı yazarın tahmini, baskı %80 altında süpürme neredeyse etkisiz
- Sürüm yok, paket yok: kurulum `make` ile derlemeye dayanıyor, Windows'ta WSL kokusu var; oyun sürümü repoyla eşzamanlı değilse sürüklenme riski
- Virallik kalıcı değer sanılabilir: yıldız sayısı teknik olgunluğu değil X algoritmasının bir günlük ivmesini ölçüyor olabilir

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **392** · Fork: **1** · Açık issue: **0** · Son commit: [2026-12-25](https://github.com/1kleos1/Last-Drop/commit/1e1f2e876973192399bc322c7b796d5b749b3387) · Son sürüm: yok · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/1kleos1/Last-Drop)
- Değerlendirme (2026-12-27): **aktif ama çok genç ve tek kişilik** — 22 Aralık'ta açıldı, 25 Aralık'ta son commit; viral ivme yüksek, kalıcılık tek geliştiriciye bağlı ve hiç sürüm yayımlanmadı.

## Best practices
- **Senaryo:** Sayfadaki sayıyı doğrulamak istiyorsun → **Nasıl kullanılır:** `make` sonrası `./lastdrop --shake 100` ve `--sweep 2 --shake 3` çıktısını README tablosuyla karşılaştır; sonra `python3 -m unittest discover tests -v` gerileme testlerini koştur
- **Senaryo:** Oyunu arkadaşla paylaşıyorsun → **Nasıl kullanılır:** Günlük meydan okumayı (`#daily`) tek atış olarak kullan; sonucu kopyala-yapıştır metniyle gönder, kendi sallama/süpürme sayını da yaz
- **Senaryo:** Süpürme tekniğini gerçekten deneyeceksin → **Nasıl kullanılır:** Önce NHS tek sayfalık yönergesini ve NICE QS45'i oku; "üç parmak geriden başla" kuralını insan denemesi gibi alma, yanma/kan/ağrı varsa doktora git
- **Senaryo:** Modeli değiştirip kendi çalışmanı yapıyorsun → **Nasıl kullanılır:** `data/` altındaki seferleri baz al, parametre varsayımlarını (kas gücü, %20 anchor) `docs/MODEL.md` ile sorgula; `./study out` ile tam 20.754 koşusunu tekrarla
- **Senaryo:** Grafiklerin kaynağını istiyorsun → **Nasıl kullanılır:** `pip install` ile bağımlılıkları kurup `python3 figures/make.py` koştur; yazı tipi lisanslarını `figures/fonts` içinde ayrıca kontrol et

## Alternatifler
- **NHS RDaSH üretral sağma yönergesi** — gerçek, klinik onaylı teknik adımları istiyorsan; benzetime gerek bırakmaz
- **NICE QS45 kalite beyanı** — İngiltere resmî sağlık kılavuzunda "öğretilmeli" diye geçmesini ve dayandığı denemeyi görmek istiyorsan
- **Pelvik taban egzersizleri (1997 denemesi ve devamı literatür)** — uzun vadeli kalıcı çözüm istiyorsan; süpürme anlık boşaltır, egzersiz asıl kası eğitir
- **Genel SPH/akışkan kutusu benzetimleri (ör. OpenFOAM öğreticileri)** — U-boru fiziğini ciddiye alıp kendi geometrini kurmak istiyorsan; karşılığında şaka ve oyun katmanı yok

## Karar özeti
- ✅ **Kullan:** Komik görünen ama sayılarını denetlemeye açan bir fizik şakasını izleyip oynamak, NHS/NICE kaynaklı gerçek tekniği görmek ve benzetimi kendi parametrelerinle yeniden koşturmak istiyorsan.
- ❌ **Kullanma:** Bunu tıbbi kanıt ya da tedavi önerisi sayıyorsan; sürümlü, çok katkıcılı olgun bir projeye ihtiyaç duyuyorsan; ya da virallik sonrası tek kişilik bakım riskini göze alamıyorsan.
