# motionscript — JavaScript ve TypeScript sahnelerini videoya dönüştüren komut satırı aracı

**Repo:** https://github.com/egoist/motionscript · **Dil:** Go · **Lisans:** Yok — depoda lisans dosyası bulunmuyor

## Ne işe yarar?
MotionScript, JavaScript veya TypeScript ile yazılan sahneyi videoya çeviren `mos` adlı komut satırı aracıdır. Tarayıcı, Node.js veya ffmpeg kurmadan tek programla çalışır. Dosyayı kaydedince ön izleme yenilenir; tek kare PNG ya da MP4 alabilirsin. Sahne React'e benzeyen JSX ile yazılsa da gerçek tarayıcı sayfası değildir.

## Kullanım alanları
- Veriden hareketli grafik üretmek.
- Kod ile kısa başlık animasyonu yapmak.
- Videodan kapak karesi almak.
- Ajana TSX ile video taslağı hazırlatmak.

## Avantajlar
- **Kolay taşınır:** tek dosyalı araç Mac, Windows ve Linux'u hedefliyor.
- **Canlı ön izleme:** kare kare gezme ve kaydedince yenileme var.
- **Yerleşik ajan belgesi:** `mos skill` kullanım kurallarını gösteriyor.
- **GPU yoksa CPU yolu** düşünülmüş; videoyu işletim sisteminin kodlayıcısı hazırlıyor.

## Dezavantajlar
- **Lisans yok:** kaynak görünür olsa da ürüne katma veya değiştirip dağıtma izni belirtilmemiş ([#2](https://github.com/egoist/motionscript/issues/2)).
- **Tarayıcı özellikleri çalışmayabilir:** DOM ve bütün npm kitaplıkları desteklenmez.
- **Görsel hatalar açık:** 1'den küçük radyal geçiş düz renk oluyor (#3), arka yüz gizleme 3B dönüşte yanılabiliyor (#4).
- **CPU'ya otomatik dönüşte düzeltme bekliyor** (PR #5).
- **Bakım durmuş:** 9 Aralık'tan beri ana dal değişmemiş; 0.1.2 erken sürüm.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **293** · Fork: **13** · Açık issue/PR: **4** · Son commit: [2026-12-09](https://github.com/egoist/motionscript/commit/5b57b790cb43a221b0ace1eb576f5797badbd123) · Son sürüm: [v0.1.2](https://github.com/egoist/motionscript/releases/tag/v0.1.2) (2026-12-09) · Son push: 2026-12-09 · Arşiv: hayır · [GitHub](https://github.com/egoist/motionscript)
- Değerlendirme (2026-12-30): **durgun** — 9 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler ve kayıtlar incelendi, video üretilmedi.

## Best practices
- **Senaryo:** Kişisel deneme → **Nasıl kullanılır:** `mos init` ile başla, sahneyi önce `mos still` ile üç farklı karede kontrol et.
- **Senaryo:** Geçiş efekti → **Nasıl kullanılır:** Radyal yarıçapı piksel olarak ver, `0.5` gibi oran kullanma.
- **Senaryo:** Yayın işi → **Nasıl kullanılır:** Ticari kullanım veya dağıtımdan önce yazardan yazılı lisans iste.

## Alternatifler
- **Remotion** — React ve tarayıcı bileşenleriyle video hazırlayacaksan; lisansını ayrıca kontrol et.
- **hyperframes** — HTML/CSS tabanlı, açık lisanslı ve ajan odaklı araç istiyorsan.
- **FFmpeg** — Var olan klipleri kesip dönüştüreceksen.

## Karar özeti
- ✅ **Kullan:** Tarayıcısız kod videosu fikrini kişisel olarak denemek ve kaynak yapısını incelemek istiyorsan.
- ❌ **Kullanma:** Ticari kullanım izni, sürekli bakım veya eksiksiz tarayıcı uyumluluğu gerekiyorsa.
