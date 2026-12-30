# cpp-motion-guide — Yapay zekâyla video üretmeden önce kamera hareketlerini prova eden C++ sahneleri

**Repo:** https://github.com/cth9191/cpp-motion-guide · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
C++ Motion Guide, yapay zekâ videosu üretmeden önce kamera ve kurgu zamanlamasını denemeni sağlar. Kodlama ajanı basit bir 3B sahne yazar, bilgisayarın 1080p sessiz MP4 üretir. Bu klibi video modeline hareket rehberi olarak verir, görünümü ayrı resimlerle tarif edersin. Böylece kredi harcamadan çekim süresini ve kesmeleri düzeltirsin.

Bu proje video üretmez; video modelinin hangi sırada hareket edeceğini gösteren kaba bir ön film hazırlar. Kamera uzaklığı, lens ve kesme anı basit nesnelerle denenir. Sonra gerçek yüz, giysi ve doku için ayrı bir resim verirsin. "Karakter ne kadar koşacak?" sorusunu pahalı üretime geçmeden çözmek burada daha önemlidir.

Mac'te `mac_guide.py`, Windows'ta `guide.py` kullanılır. Ajan çekim listesini `film.cpp` dosyasına uyarlar. En zor sahne tek başına üretilebildiği için bütün filmi baştan bekletmeden çerçeve ve sıra düzeltilebilir.

## Kullanım alanları
- Uçak veya araç takibinde kamera yolunu denemek.
- Aynı sahnenin iki kesme ritmini karşılaştırmak.
- Video modeline net zamanlama referansı vermek.
- Ajanla kısa bir çekim listesi hazırlamak.
- Oyunda ekran geçişinin kaç saniye sürmesi gerektiğini anlatmak.
- Üretim ekibine karakter ve kamera yönünü basit filmle vermek.
- Ücretli video modeline aynı hareketi üç ayrı görünümle denetmek.

## Avantajlar
- **Yerel ve kredisiz prova:** hazır örnekler API anahtarı istemiyor.
- **Mac ve Windows desteği:** Metal ve Direct3D 11 kullanıyor; Mac'te CPU'ya dönebiliyor.
- **Tek plan düzeltilebilir:** bütün filmi yeniden üretmeden bir çekim alınabiliyor.
- **Uygulamalı anlatım:** WHITEOUT filminin gerçek istemleri ve hatası gösteriliyor; lisans MIT.
- **Mac'te geri dönüş yolu var:** Metal çalışmazsa aynı sahneyi işlemciyle deneyebiliyor; hangi yöntemin kullanıldığını komut çıktısı açıkça söylüyor.
- **Mercek denemesi hızlı:** alpine örneğinde tek değer değişince görüş alanının nasıl açıldığını görmek, C++ bilgisi az kişi için iyi bir ilk ders.
- **Kesme denetimi somut:** ajan yalnız güzel tek kareyi değil, her çekimin başı, ortası ve sonu ile kesmenin iki yanını da kontrol etmeli.
- **Örnek hatası saklanmamış:** WHITEOUT'ta yaratığın erken göründüğü ilk sürüm ve bunu düzelten kısa çekim anlatılıyor.
- **Hız farkı ayrı ölçülmüş:** Windows için C++, Three.js ve Blender karşılaştırması var; tek araç her iş için en hızlı diye sunulmuyor.

## Dezavantajlar
- **Son film değildir:** çıktı sessiz ve basit; görünüm için ayrı video modeli gerekir.
- **Model hareketi birebir izlemeyebilir;** rehber yalnız yön verir.
- **C++ bilgisi yardımcı olur:** özel sahnede ajan hata yaparsa kodu okumalısın.
- **Linux ana dalda desteklenmiyor;** CPU katkıları PR olarak bekliyor.
- **Parça MP4 süresinde düzeltme açık:** kısmi çekimin zamanlaması PR #3'te ele alınıyor.
- **Ses yoktur:** kapı kapanışı veya müzik geçişi kareyle uyumluysa bile son kurguda ayrıca yerleştirmen gerekir.
- **Sahne bakımı elle yapılır:** ajan C++ dosyasını bozarsa kod okumadan sadece yeni istem vermek bazen hatayı büyütebilir.
- **Rehber gerçek görüntü değildir:** uygun ışık, el hareketi veya yüz yönünü basit küp üzerinden tam anlatamazsın.
- **Parça çekim süresi yanılabilir:** açık PR, kısmi MP4'ün oynatma hızının doğru görünmesini onarmayı hedefliyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **531** · Fork: **70** · Açık issue/PR: **4** · Son commit: [2026-12-14](https://github.com/cth9191/cpp-motion-guide/commit/59217c675c8528a8ebcd5c2c71b4d9f5f5cad00d) · Son sürüm: [v1.1.0](https://github.com/cth9191/cpp-motion-guide/releases/tag/v1.1.0) (2026-12-14) · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/cth9191/cpp-motion-guide)
- Değerlendirme (2026-12-30): **durgun** — 13 Aralık 2026'da açıldı, 1.1.0 yayımlandı, ertesi günden beri değişmedi. Belgeler incelendi, video üretilmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Beş saniyelik `alpine` sahnesini çalıştır, mercek değerini 38'den 32'ye alıp farkı gör.
- **Senaryo:** Kendi filmin → **Nasıl kullanılır:** Önce en zor tek planı `--shot` ile üret; gölge ve ayrıntıyı atla, silueti düzelt.
- **Senaryo:** Video modeli → **Nasıl kullanılır:** MP4'ü zamanlama, fotoğrafı görünüm referansı olarak ayır; ilk ücretli işi kısa tut.
- **Senaryo:** Beş saniye testi → **Nasıl kullanılır:** Hazır alpine örneğini hiç değiştirmeden çıkar. Süresi ve Metal/CPU adını not et; ilk hata ajanın yeni sahnesine ait sanılmasın.
- **Senaryo:** Çekim listesi → **Nasıl kullanılır:** Her satıra konu, kamera yönü, lens, başlangıç ve bitiş kareleri yaz. "Dramatik bir hareket" yerine "sağdan sola iki metre" gibi ölçü ver.
- **Senaryo:** Zor plan → **Nasıl kullanılır:** Yakın yüz veya hızlı dönüş kısmını `--shot` ile önce al. Orta kısmı doğru değilken bütün 25 saniyeyi üretmek zamanı saklamaz.
- **Senaryo:** Kesme kontrolü → **Nasıl kullanılır:** Geçişten önceki ve sonraki kareyi aynı ekranda aç. Kahraman birden yön değiştiriyorsa ajan önce kamera eksenini düzeltsin.
- **Senaryo:** Model geçişi → **Nasıl kullanılır:** Hareket videosunu zamanlama, ayrı görseli görünüm için ver. İkisi de farklı karakter gösteriyorsa sonuçtan hangi referansın bozulduğunu anlayamazsın.
- **Senaryo:** Filmi sonlandırmak → **Nasıl kullanılır:** Rehber dosyasını, ilk üretilen modeli ve seçilen ikinci sürümü sakla. Sonra hangi hatanın ücretli modelden, hangisinin planından geldiği görülür.

## Alternatifler
- **cpp-3d-styles** — Hareketten çok bitmiş görsel stil arıyorsan.
- **Blender** — Kamerayı elle ve görsel arayüzle düzenlemek istiyorsan.
- **Unreal Sequencer** — Daha büyük gerçek zamanlı sahne kurgulayacaksan.
- **PreVizPro** — Kod yerine sahne ve kamera rehberini görsel arayüzle hazırlayacaksan.
- **Unreal Previs** — Ekibin Unreal kullanıyorsa gerçek zamanlı kamera ve oyuncu düzeni daha tanıdık olur.

## Karar özeti
- ✅ **Kullan:** Ücretli video üretiminden önce kamera, hareket ve kesmeyi kodla netleştirmek istiyorsan.
- ❌ **Kullanma:** Tek araçla sesli son film, Linux desteği veya kodsuz zaman çizelgesi bekliyorsan.
