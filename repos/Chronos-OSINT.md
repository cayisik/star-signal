# Chronos-OSINT — Elektrik uğultusu ve ışık titreşimini tarihsel şebeke ölçümleriyle eşleştirerek kaydın ne zaman başladığını tahmin eden yerel araç (ENF adli bilişimi)

**Repo:** https://github.com/Toolbloxindex/Chronos-OSINT · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Chronos, ses ve video kayıtlarının ne zaman başladığını, kayıttaki elektrik uğultusu (mains hum — şebeke frekansının 50/60 Hz çevresindeki küçük dalgalanması) ve ışık titreşimini tarihsel şebeke ölçümleriyle eşleştirerek tahmin eder. Analiz tamamen kendi bilgisayarınızda yerel hizmet (127.0.0.1:8787) üzerinde çalışır, bulut API'sine gerek yoktur. Başlangıç arşivinde dört aylık ölçüm gelir (İrlanda Temmuz 2015, Büyük Britanya Mart 2018 ve Mart 2025, kıta Avrupası Mayıs 2019); daha geniş bölge/ay için kamusal veriden kendi arşivin kurabilirsiniz.

## Kullanım alanları
- Kayıt tarihleme (ENF — Electric Network Frequency, elektrik şebekesi frekansı): orijinal sesli, kesintisiz 2-3 dakikalık kayıtta uğultuyu bulup tarihsel kayıtla eşleştirme
- Sessiz videodan tarihleme: sesi kaldırılmış güvenlik kamerası görüntüsünde duvarda titreyen ışıktan zaman tahmini (örnek klip: 8 Mayıs 2019 18:05:05 UTC)
- Konuşma kaydı doğrulama: pub sohbetinin ilk 3 dakikasını eşleştirip kaydın katkıcının verdiği tarihe uyup uymadığını görme (örnek: 12 Mart 2018 12:48:53 UTC)
- Adli/OSINT ön incelemesi (OSINT — açık kaynak istihbarat): tarihsiz bir klibin hangi ay/bölge şebekesine uyduğunu, raporu HTML/CSV/JSON dışa aktararak gösterme
- Nerede çekildiğini soran tamamlayıcı iş: Chronos "ne zaman"ı söyler, kardeş araç RouteKey "nerede"yi yol geometrisinden çıkarır

## Avantajlar
- Yerel çalışır, kayıt dışarı çıkmaz: tarayıcı kaydı yerel hizmete gönderir; eşleştirici dosya yolu, oluşturma tarihi ya da konum etiketi almaz, bulut gerekmez
- Dürüst başarı oranları: 120 saniye ses 88 kayıtta 73'ü ±5 saniye içinde bulmuş, 60 saniyede 31/88 — kısa kayıtta erken vazgeçmeyi (withhold — zaman vermeyip çekilme) açıkça gösteriyor
- İki kanıt yolu: uğultu (ses) ve ışık titreşimi (sessiz video) aynı şebeke izini taşır; ses kaldırılmış klipte bile tarih çıkarılabiliyor
- Rakipleri gören rapor: eşleşen eğriler ve alternatif adaylar ekranda, "Save report" ile yazdırılabilir HTML, CSV karşılaştırma ve tanı JSON'u dışa aktarılır
- Genişletilebilir arşiv: başlangıç ölçümlerine kamusal veriden kendi bölge/ayını ekleyebilir, olmayan ayda yanlış tarih üretmemek için Coverage ekranından önceden bakabilirsiniz
- MIT lisansı, 35 fork ve v2.0.0 sürümü; örnekler ve referans ölçümleri paketin içinde, çevrimdışı da çalışır

## Dezavantajlar
- Arşiv boşluğu yanlış tarih üretebilir: referans ölçüm yoksa (bölge/ay eksikse) makul görünen yanlış bir tarih çıkabilir — README bunu açıkça uyarıyor, Coverage kontrolü şart
- Kısa ve sıradan kayıtlar güç: 15 saniyelik videoda akıllı telefon örneklerinin yarısından azı bulunmuş, iki grupta 33 halka açık iPhone videosunun tamamında zaman vermekten çekinmiş; seyirci gürültüsü doğruluğu sert düşürüyor (2 dk'da 55/88, gürültü +6 dB'de 35/88)
- Kesinti ve kırpma sonucu kaydırır: kayıtçı sapması (drift), yerel şebeke değişimi, kırpma ya da sesi sonradan değiştirilmiş kayıt saniyelerce kaydırabilir; eşleşme gerçekliği kanıtlamaz
- Yalnızca test edilmiş zemin macOS: Python 3.11+, FFmpeg/ffprobe ve `brew install python ffmpeg pkg-config` yolu belgelenmiş; başka sistemde kurulum denemesi sizden
- Çok yeni, iki katkıcı: 20 Aralık 2026'da açıldı, v2.0.0 aynı gün; 0 açık issue olumlu ama bakım tek kişiye (Tomás Correia) yaslı
- Referans verilerin kendi koşulları var: kod MIT ama ölçüm veri setleri kaynak şartlarına bağlıdır (SOURCES.md), veriyi yeniden yayımlarken buna dikkat edin

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **318** · Fork: **35** · Açık issue: **0** · Son commit: [2026-12-24](https://github.com/Toolbloxindex/Chronos-OSINT/commit/8b885dfe533d0b7783040bcc86950f0ec65b1b87) · Son sürüm: [v2.0.0](https://github.com/Toolbloxindex/Chronos-OSINT/releases/tag/v2.0.0) (2026-12-20) · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/Toolbloxindex/Chronos-OSINT)
- Değerlendirme (2026-12-27): **bakımda** — 20 Aralık'ta açıldı ve v2.0.0 aynı gün yayımlandı; son push 24 Aralık (üç gün önce), 0 açık issue ile sakin ama tek kişilik tempo hâlâ kırılgan.

## Best practices
- **Senaryo:** Kendi kaydını tarihlemek → **Nasıl kullanılır:** Önce Coverage ekranında bölge ve ayı kontrol edin; eksik referans varsa önce arşiv kurun, yoksa makul bir yanlış tarih alırsınız
- **Senaryo:** En doğru sonucu alma → **Nasıl kullanılır:** Kesintisiz 2-3 dakikalık, orijinal sesli ve sabit elektrik ışıklı bölümü seçin; kırpma varsa Auto yerine Custom excerpt kullanın
- **Senaryo:** Sonucu mahkemede/raporda savunma → **Nasıl kullanılır:** Eğrileri ve rakip adayları ekranda inceleyip Save report ile HTML/CSV/JSON saklayın; reddedilen bir adayı tarihleme diye sunmayın
- **Senaryo:** Önce örneklerle öğrenme → **Nasıl kullanılır:** `./chronos --example film --data examples/mini.grid` ve `--example pub` ile hazır klipleri çalıştırın; duvar ışığı örneğinde dosya adından ~15 saniye sapmayı görün
- **Senaryo:** Kısa gürültülü klipte ısrar etmeme → **Nasıl kullanılır:** 15-30 saniyelik ya da kalabalık gürültülü kayda güvenmeyin; Chronos zaman vermekten çekinirse bunu "tarihlenemiyor" diye raporlayın, zorla tarih uydurtmayın

## Alternatifler
- **RouteKey (kardeş araç)** — kaydın "nerede" çekildiğini GPS'siz videodan OpenStreetMap yol geometrisiyle çıkaracaksan; Chronos "ne zaman"ı, RouteKey "yer"i çözer, ikisini birlikte kullanmak tam OSINT resmi verir
- **Audacity ile elle spektrum (grafik) inceleme** — uğultuyu kendi gözünle görmek istiyorsan; ağır ve yorucu ama hangi frekans izini neyle eşleştirdiğin tamamen elinde olur
- **Ticari adli ses analizi araçları** — mahkeme zinciri (chain of custody — delil takip kaydı) ve destek sözü gerekiyorsa; Chronos'un yerel ve ücretsiz oluşunun karşılığında bu araçlar ücretli ve kapalıdır
- **Dosya üstverisi (metadata) ve kamera kayıtları inceleme** — kaydın kendi tarih etiketi güvenilirse; Chronos üstveriyi bilerek kullanmaz, çünkü etiketi değiştirilmiş kayıtları yakalamak için vardır

## Karar özeti
- ✅ **Kullan:** Kesintisiz 2-3 dakikalık, orijinal sesli ya da sabit ışıklı bir kaydın ne zaman başladığını, kaydı bilgisayarından çıkarmadan ve başarı oranlarını bilerek tahmin etmek istiyorsan.
- ❌ **Kullanma:** Klibin 15-30 saniyelik, kalabalık gürültülü ya da sıradan telefon çekimi ise; bölge/ayın referans ölçümü arşivinde yoksa; eşleşmeyi kaydın gerçekliğinin kanıtı sayacaksan; ya da macOS dışında sorunsuz kurulum bekliyorsan.
