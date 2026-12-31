# motionscript — JavaScript ve TypeScript sahnelerini videoya dönüştüren komut satırı aracı

**Repo:** https://github.com/egoist/motionscript · **Dil:** Go · **Lisans:** Yok — depoda lisans dosyası bulunmuyor

## Ne işe yarar?
MotionScript, JavaScript veya TypeScript ile yazılan sahneyi videoya çeviren `mos` adlı komut satırı aracıdır. Tarayıcı, Node.js veya ffmpeg kurmadan tek programla çalışır. Dosyayı kaydedince ön izleme yenilenir; tek kare PNG ya da MP4 alabilirsin. Sahne React'e benzeyen JSX ile yazılsa da gerçek tarayıcı sayfası değildir.

Sahnen bir zaman çizelgesi gibi çalışan koddur. "Şu karede yazı buradaydı, bu karede şuraya geldi" dersin; araç her kareyi hesaplayıp sistemin video kodlayıcısına verir. Mac'te AVFoundation, Windows'ta Media Foundation, Linux'ta GStreamer kullanıldığı için ayrı bir ffmpeg indirmezsin. Linux'taki bu bağımlılığı "hiçbir şey gerekmez" sözünün dışında düşünmek yararlıdır.

`mos preview` pencere açar, zaman çubuğunda gezdirir ve dosyayı kaydettiğinde yeniler. `mos still` tek kareyi, `mos frames` bütün kareleri resim olarak verir. Bu ikisi, uzun videoyu işlemeden kesilen yazıyı yakalamak için en ucuz yoldur.

## Kullanım alanları
- Veriden hareketli grafik üretmek.
- Kod ile kısa başlık animasyonu yapmak.
- Videodan kapak karesi almak.
- Ajana TSX ile video taslağı hazırlatmak.
- Haftalık JSON verisinden aynı biçimde kısa grafik klip çıkarmak.
- Kare dizisini başka kurgu programında şeffaf katman gibi kullanmak.
- Yeni bir çizim motorunun React benzeri kodu nasıl okuduğunu incelemek.

## Avantajlar
- **Kolay taşınır:** tek dosyalı araç Mac, Windows ve Linux'u hedefliyor.
- **Canlı ön izleme:** kare kare gezme ve kaydedince yenileme var.
- **Yerleşik ajan belgesi:** `mos skill` kullanım kurallarını gösteriyor.
- **GPU yoksa CPU yolu** düşünülmüş; videoyu işletim sisteminin kodlayıcısı hazırlıyor.
- **Yazım yardımı hazır:** `mos init` TypeScript tanımlarını proje içine koyuyor. Düzenleyici hangi özelliğin var olduğunu gösterince tahminle CSS yazmak azalıyor.
- **Ses de kodla üretilebiliyor:** `synthSound` küçük geçiş seslerini ek dosya aramadan hazırlıyor; WAV, MP3 ve başka biçimler de okunuyor.
- **Aynı kare yeniden çizilmiyor:** değişmeyen kareleri tanıyıp tekrar kullanması, uzun süre duran başlıklarda işi kısaltabilir.
- **Güncelleme denetimi kapatılabiliyor:** `MOS_NO_UPDATE_CHECK=1` ile günlük kontrolü durdurup belirli sürümle çalışabiliyorsun.

## Dezavantajlar
- **Lisans yok:** kaynak görünür olsa da ürüne katma veya değiştirip dağıtma izni belirtilmemiş ([#2](https://github.com/egoist/motionscript/issues/2)).
- **Tarayıcı özellikleri çalışmayabilir:** DOM ve bütün npm kitaplıkları desteklenmez.
- **Görsel hatalar açık:** 1'den küçük radyal geçiş düz renk oluyor (#3), arka yüz gizleme 3B dönüşte yanılabiliyor (#4).
- **CPU'ya otomatik dönüşte düzeltme bekliyor** (PR #5).
- **Bakım durmuş:** 9 Aralık'tan beri ana dal değişmemiş; 0.1.2 erken sürüm.
- **React bilgisi yanlış güven verebilir:** JSX aynı görünür, fakat tarayıcı düzeni ve her CSS özelliği aynı değildir. Kopyaladığın web bileşeni boş veya kaymış çıkabilir.
- **Kodlayıcı bilgisayara göre değişir:** aynı sahne Mac ve Linux'ta farklı dosya boyutu, renk veya hız üretebilir; teslim makinesini baştan seçmelisin.
- **Küçük topluluk var:** beş açık kayıt yanıt beklerken bakım durmuş. Sıkışınca çözümü büyük ihtimalle kaynakta kendin arayacaksın.
- **İzin belirsizliği işin başında önemlidir:** ürettiğin videonun izni ile aracı kopyalama izni ayrı konulardır; ikisi hakkında da yazılı bir açıklama bulunmuyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **293** · Fork: **13** · Açık issue/PR: **4** · Son commit: [2026-12-09](https://github.com/egoist/motionscript/commit/5b57b790cb43a221b0ace1eb576f5797badbd123) · Son sürüm: [v0.1.2](https://github.com/egoist/motionscript/releases/tag/v0.1.2) (2026-12-09) · Son push: 2026-12-09 · Arşiv: hayır · [GitHub](https://github.com/egoist/motionscript)
- Değerlendirme (2026-12-30): **durgun** — 9 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler ve kayıtlar incelendi, video üretilmedi.

## Best practices
- **Senaryo:** Kişisel deneme → **Nasıl kullanılır:** `mos init` ile başla, sahneyi önce `mos still` ile üç farklı karede kontrol et.
- **Senaryo:** Geçiş efekti → **Nasıl kullanılır:** Radyal yarıçapı piksel olarak ver, `0.5` gibi oran kullanma.
- **Senaryo:** Yayın işi → **Nasıl kullanılır:** Ticari kullanım veya dağıtımdan önce yazardan yazılı lisans iste.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Betiği önce oku, sonra `MOS_VERSION` ile sürüm belirt. Çalıştırdığın ikili dosyanın hangi sürüm olduğunu proje notuna ekle.
- **Senaryo:** Yazı kontrolü → **Nasıl kullanılır:** En uzun Türkçe başlığı, `ğ` ve `İ` harflerini ilk karede dene. `mos still` çıktısını yüzde 100 boyutta açıp kesilme ara.
- **Senaryo:** Renk geçişi → **Nasıl kullanılır:** Görünmeyen radyal geçişte merkez oran, yarıçap piksel gibi davranıyor. #3 kapanana kadar ikisini aynı ölçü sanma.
- **Senaryo:** Üç boyutlu kart → **Nasıl kullanılır:** Ön ve arka yüzü iç içe döndürüyorsan #4'teki hatayı sına. Gerekirse arka yüzü belirli karede kendi kodunla gizle.
- **Senaryo:** Ekran kartsız sunucu → **Nasıl kullanılır:** Uzaktan işleme başlamadan bir saniyelik video dene. Araç kendiliğinden CPU'ya geçmiyorsa seçeneği açıkça belirt veya düzeltmeyi bekle.
- **Senaryo:** Çıkış yolu → **Nasıl kullanılır:** Veri ve metni ayrı JSON'da tut. Proje terk edilirse aynı içeriği Remotion veya hyperframes sahnesine taşımak kolaylaşır.

## Alternatifler

- **[bloodshot](https://star-signal.winternai.workers.dev/repos/bloodshot/)** — tıklamak yerine kodla film yazdığınız, Blood dilinde tek ~5 MB'lık yerel ikili dosyaya derlenen kod-öncelikli film stüdyosu.
- **[hyperframes](https://star-signal.winternai.workers.dev/repos/hyperframes/)** — HTML/CSS ile yazılan sayfaları deterministik MP4 videoya çeviren açık kaynak, ajan-öncelikli video render framework'ü.
- **[motionmaxxing](https://star-signal.winternai.workers.dev/repos/motionmaxxing/)** — Bir kodlama ajanıyla hareketli grafik hazırlarken sahne düzeni ve animasyon zamanlaması konusunda tasarım rehberliği arıyorsanız.

## Karar özeti
- ✅ **Kullan:** Tarayıcısız kod videosu fikrini kişisel olarak denemek ve kaynak yapısını incelemek istiyorsan.
- ❌ **Kullanma:** Ticari kullanım izni, sürekli bakım veya eksiksiz tarayıcı uyumluluğu gerekiyorsa.
