# figOS — Yuvarlak dokunmatik ekranlı ESP32-S3 kartları için işletim sistemi

**Repo:** https://github.com/lcoutodemos/figOS · **Dil:** C · **Lisans:** Apache-2.0

## Ne işe yarar?
figOS, yuvarlak dokunmatik ekranlı ESP32-S3 cihazlar için küçük bir işletim sistemidir. Saat ekranı, uygulama menüsü, bildirim, hızlı ayar ve hazır arayüz parçaları sunar. Uygulamalar C ile yazılabilir veya WebAssembly olarak USB'den yüklenebilir. Kart almadan önce bütün sistemi macOS ya da Windows'taki simülatörde deneyebilirsin.

Sistemin dört ana yönü vardır: saatten yukarı kaydırınca uygulamalar, sağa kaydırınca bildirimler, sola kaydırınca kutucuklar, aşağı kaydırınca hızlı ayarlar açılır. Üst düğme her yerden saate döner. Bu ortak düzen, her küçük uygulamanın kendi geri dönüş yolunu icat etmesini önler.

Uygulama iki biçimde hazırlanır. C uygulaması bütün sistemle birlikte derlenip karta yazılır. WebAssembly uygulaması ise USB'den ayrıca kurulabilir ve bütün aygıt yazılımını yenilemez. İlk denemede simülatör, aynı uygulamayı bilgisayar penceresinde açarak kart beklemeden sonuç gösterir.

## Kullanım alanları
- Masa üstü kumanda veya akıllı düğme yapmak.
- Yuvarlak ekranda saat, hava durumu ve zamanlayıcı göstermek.
- Termostat arayüzü denemek.
- Ajanla küçük cihaz uygulaması geliştirmek.
- Pomodoro süresini dönen düğmeyle ayarlayan masa aygıtı yapmak.
- Eğimle oynanan küçük oyun için hareket algılayıcısını denemek.
- Ürün ekibine donanımdan önce ekran akışını video olarak göstermek.

## Avantajlar
- **Kartsız başlanır:** simülatör aynı sistemi fareyle çalıştırıyor.
- **Yuvarlak ekrana özel:** sekiz denetim çember düşünülerek hazırlanmış.
- **On bir örnek uygulama:** çalışan koddan uyarlayabilirsin.
- **Buluta gerek yok:** bilgisayar bağlantısı aynı ağda, uygulama bazında izinle kuruluyor; lisans Apache 2.0.
- **Simülatör yalnız pencere değil:** betikle bütün ekranları PNG, tek sayfa görüntü, film ve GIF olarak kaydedebiliyor. Tasarım değişikliklerini yan yana görmek kolay.
- **Çember için özel parçalar var:** iki tekerlek, termostat, dilim grafik ve tamamlanan halka gibi kontroller köşeli ekran bileşeninden zorla dönüştürülmüyor.
- **Bilgisayar yetkisi ayrılıyor:** eşleştirme bir kez yapılsa da hangi uygulamanın ağa ulaşacağını ayrıca seçiyorsun.
- **Kart özellikleri saklanmıyor:** hareket algılayıcısı, hoparlör, mikrofon ve eksik saat pili tablo ile anlatılıyor; satın almadan önce eksiği görebiliyorsun.
- **Ajan için çalışma sırası yazılı:** `AGENTS.md`, derlemeden ekran görüntüsünü incelemeye kadar yolu anlatıyor.

## Dezavantajlar
- **Yalnız iki kart ana dalda destekleniyor;** başka M5Stack ve LilyGO modelleri PR veya istek hâlinde.
- **Akıllı saat hazır değil:** Bluetooth, telefon bildirimi ve kablosuz güncelleme yok.
- **C arayüzü değişebilir:** 0.1 geliştirici ön izlemesinde uyumluluk sözü verilmiyor.
- **Kart ayrıntısı önemli:** Waveshare'in 32 MB sürümü isteniyor; saat pili ve titreşim yok.
- **Linux simülatörü az denenmiş;** son ana dal değişikliği 18 Aralık.
- **Simülatör gerçek dokunuş değildir:** fareyle hassas görünen küçük düğme parmakla zor basılabilir. Ekran kenarı ve kalın eldiven gibi durumları ancak cihaz gösterir.
- **Saat her açılışta ağdan destek isteyebilir:** kartta ayrı saat pili yok. Güç kesilince doğru zamanı nasıl geri alacağını uygulamanda düşünmelisin.
- **Kasa ve kablo ayrı iştir:** işletim sistemi, dönen düğmeyi veya pili güvenli ürüne dönüştürmez; ısı, sabitleme ve şarj kısmı sana kalır.
- **Metin alanı çok dar:** 240 piksellik yuvarlak ekranda köşelerin kullanılmaması uzun ürün adını hızla keser.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **372** · Fork: **39** · Açık issue/PR: **17** · Son commit: [2026-12-18](https://github.com/lcoutodemos/figOS/commit/b82f0420d1c4a9c386278a0101a6349d3eb4d0fb) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/lcoutodemos/figOS)
- Değerlendirme (2026-12-30): **erken aşama** — 15 Aralık 2026'da açıldı. Yeni kart katkıları sürüyor, ama kararlı sürüm yok. Belgeler ve kayıtlar incelendi, karta yazılmadı.

## Best practices
- **Senaryo:** Satın almadan önce → **Nasıl kullanılır:** `bin/figos sim` ile uygulamanı 240 ve 466 piksel ekranda dene.
- **Senaryo:** İlk uygulama → **Nasıl kullanılır:** `bin/figos new app` şablonundan tek düğme yap, uzun Türkçe başlığın kenarda kesilmediğini kontrol et.
- **Senaryo:** Kumanda → **Nasıl kullanılır:** Altı haneli eşleme kodunu iki ekranda karşılaştır, yalnız gereken bilgisayar izinlerini ver.
- **Senaryo:** Kart seçimi → **Nasıl kullanılır:** Satın alma kodunda 32 MB ve doğru ekran modelini kontrol et. Aynı görünümlü 16 MB kart, hazır yapıyla çalışmayabilir.
- **Senaryo:** Simülatör günü → **Nasıl kullanılır:** Uygulamayı 240 ve 466 piksel profilinde çalıştır, sonra boş, hata ve uzun metin ekranlarını kaydet. Yalnız mutlu yolu göstermek yeterli değil.
- **Senaryo:** Parmak testi → **Nasıl kullanılır:** Ana düğmeyi gerçek ölçüde kâğıda basıp başparmakla dene. Küçükse simülatörde renk değiştirmek yerine dokunma alanını büyüt.
- **Senaryo:** Güç kesintisi → **Nasıl kullanılır:** Zamanlayıcı çalışırken kartı kapatıp aç. İşin sıfırlandığını mı, sürdüğünü mü yoksa kullanıcıya sorulduğunu mu açıkça belirle.
- **Senaryo:** Link izni → **Nasıl kullanılır:** Kumanda için yalnız medya denetimine izin ver. Dosya, terminal veya bütün bilgisayarı yöneten geniş bir sunucuyu aynı ekrana bağlama.
- **Senaryo:** WASM dağıtımı → **Nasıl kullanılır:** Uygulama sürümünü, boyutunu ve gereken figOS sürümünü başlığa ekle. 0.x arayüzü değişirse eski uygulamanın neden açılmadığını kullanıcıya söyle.

## Alternatifler
- **LVGL** — Farklı kart ve ekran biçimlerinde arayüz yapacaksan.
- **ESPHome** — Ev otomasyonu sensörü ana işinse.
- **ZSWatch** — Bluetooth ve telefon bildirimi bulunan açık saat projesi arıyorsan.
- **Pebble** — Pil ömrü ve bilekte günlük kullanım, özel masa kontrolünden önemliyse.
- **M5Unified** — Tek M5Stack kartında küçük ve doğrudan C++ uygulaması yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Desteklenen yuvarlak ESP32-S3 kartında kendi küçük arayüzünü geliştirmek istiyorsan.
- ❌ **Kullanma:** Günlük akıllı saat, telefon bildirimi veya değişmeyen uygulama arayüzü gerekiyorsa.
