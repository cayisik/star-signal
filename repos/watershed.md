# Watershed — Python ve GLSL ile üretilmiş 40 saniyelik doğa filmi

**Repo:** https://github.com/Leonxlnx/watershed · **Dil:** Python · **Lisans:** Yok — kod için kullanım izni belirtilmemiş; müzik ayrı Mixkit lisansında

## Ne işe yarar?
Watershed, karlı nehirden gün batımındaki adalara uzanan 40 saniyelik doğa filminin kaynak projesidir. Dağ, su, ağaç ve kuşların bütün kareleri Python, ModernGL ve GLSL ile hesaplanmış. Sekiz çekimli film 4K ve 60 fps indirilebiliyor. Kamera, müzik ritmi, su yüzeyi ve kuş hareketinin nasıl yapıldığını incelemek için ayrıntılı bir örnek.

Film dört yeri suyla birbirine bağlar: karlı vadi, dağ gölü, resif ve ada denizi. Sekiz çekimin süresi 118 vuruşlu müziğe göre ayrılmıştır. Ajanın yalnız güzel kareler üretmesi değil, kesmenin nerede olacağı ve su çizgisinin yeni sahneye nasıl geçeceği de tasarımın parçasıdır.

Kaynakta yaklaşık 3.503 Python ve 3.325 gölgelendirici satırı bulunur. Bu sayılar okunur proje olduğunu gösterir, kısa bir şablon olduğunu değil. Yapım kopyaları ayrı klasörde tutulmuş, düzenlenebilir sürüm ise öğrenmek için düzenlenmiş. Lisans verilmediğinden incelemek ile kendi ürününe kopyalamak arasındaki sınır burada özellikle önemlidir.

## Kullanım alanları
- Kodla üretilmiş doğa filmini incelemek.
- Kamera geçişini müzik ritmine bağlamayı öğrenmek.
- GLSL ile su, kar ve ışık çalışmalarını görmek.
- Ajanla yapılmış uzun üretimin düzenini anlamak.
- Müzik vuruşu ile çekim başlangıcını tablo üzerinden incelemek.
- Bir kuş sürüsünün üç eklemle nasıl hareket ettiğini öğrenmek.
- Büyük render işinin neden bölümler hâlinde saklandığını göstermek.

## Avantajlar
- **Bütün geometri kodla:** hazır görüntü, stok video veya doku paketi kullanılmadığı belirtiliyor.
- **Süreç açık:** kamera, ritim ve gölgelendirici ayrı dosyalarda.
- **Kaldığı yerden sürebiliyor:** tamamlanan bölümler önbellekten okunuyor.
- **Bitmiş film karşılaştırma sağlıyor;** Full HD ve 4K indirilebiliyor.
- **Kurulum kontrolü ayrılmış:** `build.py check` donanımı ve sürücüyü denetliyor; doğrudan saatler sürecek 4K işe başlamıyorsun.
- **Seçili kare alınabiliyor:** `stills` ile dört farklı çekimden kanıt üretmek, bütün filmi indirmeden görünümü sınamaya yarıyor.
- **Düşük çözünürlüklü geçiş var:** `pilot`, müzik ve kesme uyumunu final görüntüden önce gösteriyor.
- **Kaynak ses belli:** kullanılan kaydın 91,537'nci saniyesinden alındığı ve dosya özetinin kontrol edildiği yazılmış; "bir müzik bulundu" demiyor.

## Dezavantajlar
- **Lisans dosyası yok:** kaynağın herkese açık olması kopyalama veya değiştirme izni vermez; talep açık ([#1](https://github.com/Leonxlnx/watershed/issues/1)).
- **Müzik ayrı koşullara bağlı:** oyun, televizyon ve fiziksel dağıtım Mixkit izninin dışında olabilir.
- **Uzun ve büyük üretim:** 4K çıktı saatler ve onlarca GB çalışma alanı isteyebilir.
- **Kurulum teknik:** Python 3.13, OpenGL 4.5 ve özel ffmpeg özellikleri gerekir.
- **Tek günlük yayın:** 12 Aralık'tan beri değişiklik yok.
- **Üretim kopyası temiz ders kodu değildir:** filmde gerçekten kullanılan klasörler, düzenlenmiş kaynaktan ayrı. Birini okuyup diğerini çalıştırırsan farklı sonuç bekleyebilirsin.
- **Entegre ekran kartı kolay iş demek değildir:** laptopta üretilmiş olması, her benzer kartta kısa sürede veya aynı belleğe sığarak bitmesini garanti etmez.
- **Komut örnekleri PowerShell ağırlıklı:** Mac veya Linux kullanıcısı dosya yolu ve OpenGL desteğini ayrıca uyarlamalı.
- **Doğa benzerdir, ölçülmüş değildir:** su, ağaç ve kuş davranışı güzel görünse de bilimsel çevre veya uçuş modeli sayılmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **313** · Fork: **42** · Açık issue/PR: **1** · Son commit: [2026-12-12](https://github.com/Leonxlnx/watershed/commit/f1afc12a1aacd85200a0aad4ea0c6aa70ed668bb) · Son sürüm: [v1.0.0](https://github.com/Leonxlnx/watershed/releases/tag/v1.0.0) (2026-12-12) · Son push: 2026-12-12 · Arşiv: hayır · [GitHub](https://github.com/Leonxlnx/watershed)
- Değerlendirme (2026-12-30): **tamamlanmış örnek** — 12 Aralık 2026'da açıldı ve 1.0.0 yayımlandı. Belgeler incelendi, film yeniden üretilmedi.

## Best practices
- **Senaryo:** İzlemek → **Nasıl kullanılır:** Filmi önce Full HD aç, kamera hareketini proje dosyasındaki çekim listesiyle eşleştir.
- **Senaryo:** Teknik öğrenmek → **Nasıl kullanılır:** Kod kopyalamak yerine tek su fikrini kendi başına yeniden yaz ve kaynağı belirt.
- **Senaryo:** Yeniden kullanım → **Nasıl kullanılır:** Kodu ürüne koymadan önce yazardan açık izin al, müziği kendi lisanslı kaydınla değiştir.
- **Senaryo:** İzleme çalışması → **Nasıl kullanılır:** Sekiz çekimin ilk karesini tabloyla durdur. Kameranın yönünü, su çizgisini ve kesmedeki sesi yazdıktan sonra filmi sürekli izle.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Yalnız `check` ve iki `still` ile başla. Sorunlu gölgelendirici çıkarsa bütün `scipy` ve FFmpeg paketlerini rastgele yenileme; sürücü sürümünü not et.
- **Senaryo:** Bölüm işleme → **Nasıl kullanılır:** Pilot, son 4K ve ses için ayrı disk klasörleri kullan. Önbelleği silmeden önce hangi bölümün yeniden üretileceğini listele.
- **Senaryo:** Öğrenme projesi → **Nasıl kullanılır:** Tek nehir kesitini kendi notlarından yeniden kur. Kodun satırlarını kopyalayıp adları değiştirmek, lisans eksikliğini gidermez.
- **Senaryo:** Sinema düzeni → **Nasıl kullanılır:** Kar, göl ve deniz için ayrı renk kararı al ama aynı ufuk ve akış yönünü koru. Sekiz sahnenin farklı filmler gibi durmasını önle.
- **Senaryo:** Yayın kontrolü → **Nasıl kullanılır:** Orijinal filmi paylaşırken kaynak bağlantısı ve müzik hakkını yaz. Kendi filmin için projenin kodu veya ses dosyası kullanılmışsa izin belgesini ayrı sakla.

## Alternatifler
- **mote** — MIT lisanslı arazi kodunu etkileşimli incelemek istiyorsan.
- **cpp-3d-styles** — Yeniden kullanıma açık kısa film örnekleri arıyorsan.
- **Blender** — Benzer sahneyi elle ve kendi varlıklarınla kuracaksan.
- **Unreal Landmass** — Etkileşimli dağ ve su sahnesini görsel oyun motorunda hazırlamak istiyorsan.
- **Nuke** — Ham katmanlardan son renk, sis ve birleştirme için profesyonel yazılım gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Bitmiş filmi izlemek ve üretim fikirlerini öğrenmek istiyorsan.
- ❌ **Kullanma:** Kaynağı izinsiz kopyalayıp ticari projede kullanacaksan veya hızlı, küçük bir şablon arıyorsan.
