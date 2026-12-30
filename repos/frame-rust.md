# frame-rust — Windows masaüstünde videoları ve Live2D modellerini duvar kâğıdı olarak oynatır

**Repo:** https://github.com/aliumutidiz/frame-rust · **Dil:** Rust · **Lisans:** GPL-3.0

## Ne işe yarar?
frame-rust, Windows masaüstünde video, web sayfası, Live2D karakter ve Wallpaper Engine sahnelerini duvar kâğıdı olarak oynatan ücretsiz bir uygulamadır. Steam'deki Wallpaper Engine aboneliklerin varsa kitaplığa hazır gelir; yoksa kendi videolarını veya ücretsiz kaynakları kullanabilirsin. Saat, hava durumu ve müzik gibi 119 masaüstü aracı da var. Linux sürümü deneysel.

Wallpaper Engine kullanıyorsan Steam aboneliklerin doğrudan kitaplıkta görünür. Kullanmıyorsan Discover bölümü Wallhaven, NASA, Wikimedia Commons ve MotionBGs üzerinden kaynak arar. Seçtiğin sahneyi gerçek masaüstünde bir dakika deneyebilirsin; kabul etmezsen eski görüntü döner. Müzik bölümünde sevdiğin sahne arkada dururken albüm kapağı, şarkı adı ve ses görselleştirmesi öne gelebilir.

Wallpaper Engine'i tamamen silmek yerine onu yanında tutmak ilk deneme için daha güvenlidir. frame-rust bu dosya biçimini açık kaynak olarak yorumlar, ama özel sahne yazılımlarının tümünü birebir çalıştırdığını söylemez.

## Kullanım alanları
- Mevcut Wallpaper Engine arşivini açık kaynak uygulamada kullanmak.
- Her monitöre farklı hareketli duvar kâğıdı koymak.
- Müzik çalarken albüm kapağını arka plana taşımak.
- Masaüstüne saat, takvim ve sistem göstergesi eklemek.
- OLED ekranda görüntüyü zamanla değiştirmek.
- Gün saatine göre değişen duvar kâğıdı listesi hazırlamak.
- Çok monitörlü masada tek görüntüyü bütün ekranlara yaymak.

## Avantajlar
- **Oyuna engel olmaz:** tam ekran, kilit ekranı ve pil tasarrufunda duraklar.
- **Hafif boşta kullanım:** arayüz kapanınca 1 MB'den az etkin bellek bildiriliyor.
- **Türkçe arayüz** var; hesap, telemetri ve ücret yok.
- **Kendi aracını yapabilirsin:** tek JSON dosyasıyla yeni gösterge ekleniyor.
- **Dosyaların kaynağı doğrulanabilir:** GitHub derleme kanıtı sunuluyor.
- **Monitör seçenekleri esnek:** her ekrana ayrı sahne verilebiliyor veya tek sahne hepsine uzatılıyor.
- **Araçların yeri gerçek plan üzerinde seçiliyor:** saat, takvim ve ölçerleri masaüstü resminde sürükleyebiliyorsun.
- **OLED koruması düşünülmüş:** aynı görüntü uzun süre kalmadan listedeki sonrakine geçiliyor.
- **Kapanınca arayüz temizleniyor:** resim gösterilirken ayrılan bellek daha yüksek olsa da ana pencere kapanınca küçük arka plan süreci kalıyor.
- **Geçici deneme güven verir:** duvar kâğıdını gerçek masaüstünde görür, seçim yapmazsan bir dakika sonra eskisine dönersin. Aydınlık yazıların okunup okunmadığını önizleme resminden daha iyi anlarsın.

## Dezavantajlar
- **Her sahne aynı görünmez:** bazı efekt, özel gölgelendirici ve 3B ışıklar Wallpaper Engine'den farklı.
- **Workshop için asıl uygulama gerekir:** sahne ve hazır gölgelendiriciler Wallpaper Engine kurulumundan okunuyor.
- **3.7.0 ve öncesi imzasız:** SmartScreen veya antivirüs uyarı verebilir.
- **Linux pürüzlü:** çoğunlukla GNOME'da denenmiş, otomatik güncelleme ve masaüstü araçları yok.
- **Bellek sahneye bağlı:** 55 katmanlı örnek 134 MB kullanıp 474 MB ayırıyor; ekran kartı belleği ayrı.
- **GPL-3.0:** kodu ürününe gömersen paylaşım koşulları uygulanır.
- **VLC algılama açık sorun:** Windows'ta bazı oynatmalar müzik sahnesine geçmiyor (#343); kullandığın sürümde sınamalısın.
- **Pano kolaylığı eksik:** resmi doğrudan panodan duvar kâğıdı yapma isteği henüz açık (#350).
- **Ücretsiz kaynak her zaman serbest kullanım demek değil:** Discover ile gelen görüntünün paylaşım koşulu ayrı olabilir.
- **119 araç dikkat dağıtabilir:** az sayıda ölçer kullanmazsan sade bir masaüstü yerine sürekli hareket eden bir ekran elde edersin.
- **Belgedeki bellek değeri yanlış okunabilir:** 12 MB kullanılan resim için 151 MB alan ayrılmış görünüyor. Yalnız ilk sütuna bakıp bütün uygulamanın 12 MB olduğunu söylemek doğru olmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.753** · Fork: **127** · Açık issue/PR: **23** · Son commit: [2026-12-29](https://github.com/aliumutidiz/frame-rust/commit/7d3e553367226b13a62579e5f44f36e51a6937b1) · Son sürüm: [v3.7.0](https://github.com/aliumutidiz/frame-rust/releases/tag/v3.7.0) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/aliumutidiz/frame-rust)
- Değerlendirme (2026-12-30): **çok aktif** — 13 Aralık 2026'da açıldı ve iki haftada 3.7.0'a geldi. Açık kayıtlarda müzik algılama ve çeviri katkıları var. Belgeler incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** Geçiş → **Nasıl kullanılır:** Wallpaper Engine'i silmeden üç zor sahneyi iki uygulamada karşılaştır.
- **Senaryo:** Dizüstü → **Nasıl kullanılır:** Pilde duraklamayı açık tut, videoyu 30 FPS ile dene ve ekran kartı belleğini de izle.
- **Senaryo:** Güvenli kurulum → **Nasıl kullanılır:** Resmî sürümü indir ve `gh attestation verify` ile kaynağını kontrol et.
- **Senaryo:** Yayın yapmak → **Nasıl kullanılır:** Workshop görselini videonda kullanmadan önce sanatçısının iznine bak; uygulama lisansı görseli kapsamaz.
- **Senaryo:** Bellek ölçümü → **Nasıl kullanılır:** Resim, video ve bir Workshop sahnesini ayrı ayrı 10 dakika çalıştır; ayrılan belleği ve ekran kartını birlikte not et.
- **Senaryo:** Kendi aracı → **Nasıl kullanılır:** Belgedeki örnek JSON'dan tek kopya al, renk ve konumu değiştir, bozulunca geri dönmek için eski dosyayı tut.
- **Senaryo:** Çalma listesi → **Nasıl kullanılır:** İş saatinde hareketsiz veya koyu görüntüler seç, OLED geçişini aç ve sunum sırasında otomatik değişmeyi durdur.
- **Senaryo:** Oyun testi → **Nasıl kullanılır:** Her zaman oynadığın oyunu açıp duvar kâğıdının durduğunu ve kapanınca yeniden başladığını gör; kenarlıksız pencere kipini ayrıca dene.
- **Senaryo:** İkinci bilgisayar → **Nasıl kullanılır:** Workshop kitaplığını taşımadan önce orada da Wallpaper Engine kurulumu ve görsel hakkı bulunduğunu kontrol et; uygulama ayarı tek başına sahne dosyalarını getirmez.

## Alternatifler
- **Wallpaper Engine** — Workshop sahnelerinde en yüksek uyumluluk istiyorsan.
- **Lively Wallpaper** — Windows'ta video ve web arka planı için daha eski bir açık kaynak seçenek arıyorsan.
- **Rainmeter** — Yalnız masaüstü göstergeleri gerekiyorsa.
- **ScreenPlay** — Windows ve Linux için başka bir açık kaynak duvar kâğıdı uygulamasını denemek istiyorsan.
- **PowerToys** — Hareketli arka plan değil, pencere yerleşimi ve sistem araçları lazımsa.

## Karar özeti
- ✅ **Kullan:** Windows'ta video, Live2D ve mevcut sahnelerini ücretsiz tek uygulamada kullanmak istiyorsan.
- ❌ **Kullanma:** Bütün Workshop sahnelerinin birebir çalışması veya sorunsuz Linux desteği şartsa.
