# cdyforever-how-to-live-better — Çin'de 2026'da patlayan "高性价比人生指南" kitabını tek dosyalık, çevrimdışı çalışan mobil okuma sayfasına çeviren otomatik yansıtıcı

**Repo:** https://github.com/cdyforever/how-to-live-better · **Dil:** HTML · **Lisans:** yok (README: Unlicense / kamu malı)

## Ne işe yarar?
Bu repo yeni bir içerik üretmez; `eternity4719/HowToLiveBetter` (arşivde: `repos/HowToLiveBetter.md`) kitabını tek bir `index.html` dosyasına derleyip yayınlar. Sayfa sıfır dış bağımlılıkla (CDN yok, font yok, fetch yok) açılır; her maddeyi başlık, kanıt derecesi (A/B/C), maliyet-etkililik etiketi ve "insan diliyle" özet kartı olarak gösterir; tam metin arama, "sadece A" ve "sadece insan dili" filtreleri, karanlık/aydınlık tema, mobil düzen ve yazdırma destekler. GitHub Actions günlük olarak (TSİ 06:00) upstream'i çekip `build.py` ile yeniden üretir, içerik değiştiyse otomatik commit eder. Çevrimiçi önizleme: https://cdyforever.github.io/how-to-live-better/

**Depo yapısı.** [İncelenen sürümde](https://github.com/cdyforever/how-to-live-better/tree/f847171b100376e7157adcf940df9208353a86e9) GitHub tarafından listelenen 5 dosyanın 4 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `.github/` (1). `.github/` altında en sık görülen uzantıların dağılımı 1 `.yml`. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/rebuild.yml](https://github.com/cdyforever/how-to-live-better/blob/f847171b100376e7157adcf940df9208353a86e9/.github/workflows/rebuild.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Çince yaşam/önleme rehberini telefonun tarayıcısında, internet olmadan okumak (uçak, metro)
- Kitabı yorucu uzun bir doküman yerine aranabilir/filtrelenebilir tek panelde taramak
- USB/klavye ile tek `.html` dosyasını paylaşıp başkasının bilgisayarında açtırma
- Yazıcıya doğrudan döküp A4 kağıttan çalışma
- Upstream güncellemelerini kendisi takip etmeyen okurlara hep güncel bir yansı
- Kendi dile/jenerasyon formatına uyarlamak isteyenler için küçük bir `build.py` örneği

## Avantajlar
- Tek dosyada çalışır: kurulum, build, API anahtarı, ağ gerekmez; çift tıklayınca açılır
- Güncel kalır: günlük CI yeniden üretimi (`pushed_at` 2026-12-21), manuel tetikleme destekli
- Mobil/dokümantasyon ergonomisi güçlü: telefona özel arama çubuğu, toplanan üst bar, çok belirgin "说人话" blokları
- İçerik upstream'den gelir; bu repo yalnızca sunum katmanı ekler, kaynağı bozmaz
- Arama + A/B/C filtresi, 700+ maddelik taramayı sıradan açılabilir listeden çok daha kullanışlı yapar
- Topluluk ilgisi çok yüksek: 3 ayda ~15,6K yıldız, 1.159 fork (60 günde +14,634 yıldız, Trendshift)

## Dezavantajlar
- Lisans alanı boş: GitHub API `license: null`; README "Unlicense" dese de kullanım öncesi dosyaları doğrulamak gerek
- İçerik hazır değil, upstream'e bağımlı: yanlış/ölü kaynak gibi şikâyetler (açık issue #11 "beslenme hatalarla dolu", #9 "kaynak linkleri kırık") burada değil yukarıda düzeltilir
- Sürüm ve sayı tutarsızlığı: README hâlâ "32 bölüm / 528 madde" diyor; upstream'de içerik çoktan farklı (arşivdeki analiz 785 madde/35 bölüm; issue #3 bunu düzeltmeye çalışıyor)
- Kullanıcı şikâyetleri: AI üretimi içerik şüphesi (#5), "doğru ama sıradan tavsiyeler" (#6), mobilde "biraz kasıyor" (#1)
- Neredeyse tek bir bakımcı: repo sahipliği `cdyforever`, 35 commit'in 33'ü bot; bakımcı ilgisi düşerse yalnızca otomatik ayna sürer
- Dekont: yalnızca Çince; çok sayfalı okuma arayüzü isteyenler için VitePress önerisi hâlâ açık issue (#8)

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **15.646** · Fork: **1.159** · Açık issue/PR: **11** · Son commit: **2026-12-22** · Son sürüm: **yok** · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve son push 2026-12-22; 2026-09-18'de açılan repo 15.646 yıldıza ulaştı, otomatik yeniden üretim akışı çalışıyor ama release/sürüm etiketi yok.

## Best practices
- **Senaryo:** İnternetsiz yolculukta okumak istiyorsun → **Nasıl kullanılır:** repo ana sayfasından `index.html`'i indir (raw), telefona at, tarayıcıda aç; kitap uygulaması gerekmez.
- **Senaryo:** Sadece yüksek güvenilir maddeleri görmek → **Nasıl kullanılır:** sayfada "只看 A 级" filtresini aç, arama kutusuna konu yaz; kartlarda maliyet ve kanıt etiketiyle birlikte oku.
- **Senaryo:** Kendi güncel kopyanı üretmek → **Nasıl kullanılır:** `git clone --depth 1 eternity4719/HowToLiveBetter` (veya bu repodaki `build.py`'yi kullan), `python build.py all -o index.html --repo <upstream-dizini>`; `HLTB_REPO` ortam değişkeni de geçer.
- **Senaryo:** Kendi dile/jenerasyon formatına uyarlamak → **Nasıl kullanılır:** repo sadece 3 dosya (+ Actions); `build.py`'yi kopyala, `index.html` şablonundaki etiketleri çevir, tek dosya HTML kuralını (dış istek yok) koru.
- **Senaryo:** Hata mı burada mı upstream'de mi karar vermek → **Nasıl kullanılır:** sunum/arama hatası bu repoya issue; içerik/kaynak hatası upstream `eternity4719/HowToLiveBetter`'a bildirilmeli (bu repo içeriği değiştirmez).

**Uygulama örneği.** Çevrimdışı kopyada seçtiğiniz bir bölümün başlığını kaynakla eşleştirin. Yerel para birimi, tarih ve şehir varsayımlarını not alın. Farklı bir ülkede geçerli olmayan fiyat örneklerini kendi bütçenize doğrudan taşımayın.

İlgili kaynak — [build.py](https://github.com/cdyforever/how-to-live-better/blob/f847171b100376e7157adcf940df9208353a86e9/build.py).

## Alternatifler
- **eternity4719/HowToLiveBetter (upstream)** — kaynak dosyalar, güncel sayılar ve tam editörlük ilgin varsa; bu repo yalnızca tek dosyalık okuma cephesi
- **Upstream GitHub Pages** — resmi çevrimiçi sürüm; "diğer versiyon" geri bildirimi oraya da gidebilir
- **VitePress / Docsify gibi çok sayfalı doküman siteleri** — yüzlerce maddeyi başlık başlık gezinmek istiyorsan (issue #8'de gündemde)
- **Obsidian / yerel Markdown + Markdown export arşivi** — notlarını kendi kasanda aramak ve düzenlemek istiyorsan
- **Başka Çince hayat rehberi derlemeleri** (ör. blog toplamaları gibi üçüncü taraf listeler) — konu yelpazesini karşılaştırmalı görmek istiyorsan (içerik kalitesi doğrulanmaz)

## Karar özeti
- ✅ **Kullan:** Çince "yüksek maliyet-etkililikli yaşam rehberi"ni telefonda/çevrimdışı, aranabilir ve filtrelenebilir bir arayüzle okumak veya tek HTML dosyası olarak paylaşmak istiyorsan; upstream'e bakmadan otomatik güncel erişim işini görüyorsa.
- ❌ **Kullanma:** Sana kaynak kod/editörlük, garanti lisans netliği, sürüme bağlı sürüm/API veya Türkçe/İngilizce içerik gerekiyorsa; sorunların hızlı kapatıldığı olgun bir topluluk repoyu bekliyorsan (bu bir ayna/sunum katmanı; asıl iş upstream'de).
