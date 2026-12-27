# loop0 — ekranı olmayan, nabız/ECG/hareket/deri sıcaklığı ham verisini size veren açık kaynak bilek bandı (LOOPØ) donanımı, gömülü yazılımı ve telefonu uygulaması

**Repo:** https://github.com/Het-Bhavsar/loop0 · **Dil:** Dart · **Lisans:** CERN-OHL-S-2.0

## Ne işe yarar?
LOOPØ (loop0), WHOOP tarzı kapalı bilek bantlarının aksine ham veriyi sizde bırakan açık kaynak bir bileklik projesidir: nabız ışığı (yeşil/kırmızı/kızılötesi LED + 4 fotodiyot), iki elektrotlu ECG, saniyede 100 okuyan hareket sensörü ve deri sıcaklığı; ekran, hesap, bulut ve üyelik yoktur. Kart tasarımları (EasyEDA projesi, Gerber/BOM), kasa STEP/STL'leri, Zephyr gömülü yazılımı, Bluetooth protokolü, Python/JavaScript/Dart SDK'sı ve Flutter telefon uygulaması (iPhone/Android) tek repoda belgeli formatla gelir. Araştırma amaçlıdır, tıbbi cihaz değildir; ilk bant henüz üretilmedi.

## Kullanım alanları
- Ham sağlık verisiyle araştırma: nabız, HRV ve uyku çıkarımını kendi formüllerinle hesaplamak, veriyi cihazda ~23 gün saklayıp Bluetooth ile indirmek
- Kendi bandını üretme: 4 kartı (ana, sensör, şarj bobini, şarj paketi) JLCPCB/PCBWay'e Gerber/BOM ile gönderme, STEP/STL kasa baskısı
- Yazılım geliştirme: Apollo4 üzerine Zephyr firmware, PC'de çalışan çip modelleriyle testler, Bluetooth üzerinden imzalı güncelleme
- Uygulama/SDK entegrasyonu: Python/JS/Dart SDK ile bağlanma, bugün/uyku/canli nabız/ECG ekranları olan Flutter uygulaması
- Karşılaştırmak ve öğrenmek: WHOOP 5.0 yan yana ölçümleri, FCC fotoğraflarına dayalı söküm notları, 15 sayfa şematik
- Açık donanım ekosistemi: sert/resnek-esnek kart, küçük anten, giyilebilir ECG güvenliği gibi sorunlara katkı/açık işler

## Avantajlar
- Ham veri sizde: puan yerine ışık/hareket/ECG sinyali belgeli formatta ucuza geliyor; hesap/bulut/üyelik yok, veri telefondan yalnızca paylaşırsanız çıkar
- Her şey açık ve parçalı: donanımda CERN-OHL-S güçlü karşılıklılık, yazılımda Apache-2.0, dokümanlarda CC BY-SA; kart/kasa/firmware/SDK/uygulama birlikte, parça listesinde üretici ve sipariş kodu var
- Ciddi mühendislik belgeleri: şemalar eksiksiz, ana kart 8 katman, GreenPAK bekçisi firmware donarsa LED'leri kapatıp sıfırlar; kablosuz şarj, Bluetooth OTA güncellemesi (imzalı, eski sürüme dönüş) tasarlanmış
- Ölçülmüş karşılaştırma: WHOOP 5.0'a göre boyut/LED/teknik tablo şeffaf; nabız değerlendirme kartında WHOOP'a 2 bpm yakın temiz sinyal bildiriliyor
- Maliyet sınırı dürüst: piller ve stok durumu, pil ömrünün hesapla ~12 gün (en kötü ~8) olduğu, antenin simüle edildiği gibi açıkça yazılmış
- Topluluk çağrısı: rigid-flex, ECG güvenliği, anten gibi alanlarda yardım isteniyor, "açık öğeler" listesi dürüstçe ortada

## Dezavantajlar
- Henüz bant yok: kartlar yönlendirilmiş ve kural kontrolünden geçmiş ama üretici tarafından onaylanmamış; firmware ve uygulama gerçek cihazda hiç çalıştırılmamış, yalnızca simülasyon/emülatör
- Tıbbi cihaz değil: sağlık kararı için uygun değil; ECG "kanıtlanmamış", su geçirmezlik kanıtlanmış değil, uyku aşamaları başka saat kayıtlarında %63 doğru
- Tek geliştirici ve çok yeni: 24 Aralık 2026'da açıldı, 1 katkıcı, sürüm yok; hassas donanım işini bir kişinin sırtında taşıması riski yüksek
- Üretim öncesi açık işler: toleranslar henüz kararlaştırılmamış, bazı çipler kıt (open-items), şarjda cildin ~41°C'ye ısınması, 15 kV kıvılcım ve şebeke uğultusu gibi açık konular var
- Kendi başına inşa süreci: EasyEDA/JLCPCB bilgisi, SMD lehimleme/rigid-flex zorlukları ve anten ayarı gerçek bantta hâlâ yapılacak; hazır ürün yerine proje satın alıyorsunuz
- Lisans karmaşası: donanım/yazılım/doküman farklı lisanslarla; karşılıklılık yükümlülüğü ticari üretimde aynı lisansla paylaşımı gerektirir, LOOPØ adı lisansa dahil değil

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **568** · Fork: **98** · Açık issue: **7** · Son commit: [2026-12-26](https://github.com/Het-Bhavsar/loop0/commit/6735e75e99d6ffefc7ab9b74529675c93b73ce2e) · Son sürüm: yok · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/Het-Bhavsar/loop0)
- Değerlendirme (2026-12-27): **aktif ama üretim öncesi** — 24 Aralık'ta açıldı, 26 Aralık'ta hâlâ commit alıyor; şema/üretim dosyaları kapsamlı olsa da ilk bant yapılmadı ve ölçüm değerleri hesap/simülasyona dayanıyor.

## Best practices
- **Senaryo:** Kartları sipariş etmeden önce → **Nasıl kullanılır:** `docs/open-items.md`'deki "kartları sipariş etmeden önce" listesini okuyun; kıtlık ve tolerans kararlarını, GreenPAK/anten ayarlarını ve şarj ısısını kontrol etmeden Gerber göndermeyin
- **Senaryo:** Önce yazılımı risksiz deneme → **Nasıl kullanılır:** Firmware'i PC'deki çip modelleriyle ve uygulamayı emülatörde (sahte veriyle) çalıştırın; `firmware/` testleri ve 13+5 senaryo testleri geçmeden donanıma flaşlamayın
- **Senaryo:** Ham veriyle kendi analizin → **Nasıl kullanılır:** SDK (Python/JS/Dart) ile Bluetooth'tan bağlanıp 512 MB NAND'daki ham sinyali indirin; puanlar uygulamadan değil, açık formüllü skor kodundan üretilir
- **Senaryo:** PCB üretimi → **Nasıl kullanılır:** EasyEDA projesini (`Loop0.epro2`) içe aktarın; her kart için Gerber/BOM/konum dosyalarını üreticinin sınırlarına göre doğrulayın (JLCPCB/PCBWay kuralları repoda belirtilmiş), ilk üretimde toleransları üreticiyle netleştirin

## Alternatifler
- **WHOOP 5.0** — Hazır, su geçirmezliği ve pil ömrü kanıtlı, üyelikli bir ürün istiyorsanız; ham veri vermez, puana kilitlenir
- **Garmin / Polar / Oura** — Tıbbi olmayan ama olgun uyku/iyileşme puanları ve mobil ekosistemi yeterliyse; ham sinyal ve açık kartlar yok
- **bitalino / Biotester gibi araştırma kitleri** — Hemen kullanıma hazır ECG/EMG araştırma donanımı istiyorsanız; bileklik formu ve 23 günlük kayıt yok
- **Kendin yap ESP32/nRF tabanlı nabız sensörü projeleri** — Daha basit ve ucuz prototip yeterliyse; ECG, deri sıcaklığı ve bu seviyede belgeli üretim paketi yok

## Karar özeti
- ✅ **Kullan:** Ham nabız/ECG/hareket verinizi puanlara değil kendi analizinize ayırmak, baskı/üretim dosyaları dahil açık bir bilek bandını kendiniz üretmek ya da üzerine yazılım/SDK geliştirmek istiyorsanız.
- ❌ **Kullanma:** Tıbbi karar, kanıtlı pil/su dayanıklılığı ya da "tak ve çalış" bir ürün bekliyorsanız; ilk bandın henüz üretilmediğini, değerlerin çoğunlukla hesap/simülasyon olduğunu ve tek geliştirici riskini göz ardı edemezseniz.
