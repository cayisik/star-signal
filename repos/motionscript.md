# motionscript — JavaScript ve TypeScript sahnelerini videoya dönüştüren komut satırı aracı

**Repo:** https://github.com/egoist/motionscript · **Dil:** Go · **Lisans:** Belirtilmemiş

## Ne işe yarar?
MotionScript, TSX dahil sahne dosyalarını mos komutuyla önizler ve videoya dönüştürür. Go ile yazılmış araç kendi JavaScript motorunu ve sistemin video kodlayıcılarını kullanır.

## Kullanım alanları
- JSON verisinden hareketli grafik üretmek.
- Bir sahneden kapak karesi almak.
- Başlık animasyonunun zamanlamasını ayarlamak.

## Avantajlar
- Node.js veya Chrome kurulumu gerektirmez.
- Önizleme dosya kaydedilince yenilenir.
- GPU kullanılamadığında CPU ile çizim yapabilir.

## Dezavantajlar
- TSX desteği tarayıcı DOM API'lerini garanti etmez.
- Kodlama yolu işletim sistemine bağlıdır. Linux tarafında GStreamer kullanılır.
- CPU ile çıktı süresi uzayabilir.
- Depoda açık bir lisans beyanı bulunamadı. Yeniden dağıtım iznini doğrulayın.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **291** · Fork: **13** · Açık issue/PR: **4** · Son commit: [2026-12-09](https://github.com/egoist/motionscript/commit/5b57b790cb43a221b0ace1eb576f5797badbd123) · Son sürüm: [v0.1.2](https://github.com/egoist/motionscript/releases/tag/v0.1.2) (2026-12-09) · Son push: 2026-12-09 · Arşiv: hayır · [GitHub](https://github.com/egoist/motionscript)
- Değerlendirme (2026-12-28): Erken sürüm. Üretim öncesinde hedef sistemde kısa bir çıktı deneyin.

## Best practices
- **Senaryo:** Zamanlama → **Nasıl kullanılır:** mos preview video.tsx ile geçişi kare kare izleyin.
- **Senaryo:** Kapak → **Nasıl kullanılır:** mos still video.tsx --frame 45 -o thumb.png ile 45. kareyi inceleyin.
- **Senaryo:** Teslim → **Nasıl kullanılır:** mos render video.tsx -o out.mp4 sonrasında ses eşleşmesini hedef oynatıcıda kontrol edin.

## Alternatifler
- **Remotion** — tarayıcı tabanlı React bileşenleri için.
- **FFmpeg** — mevcut klipleri topluca dönüştürmek için.

## Karar özeti
- ✅ **Kullan:** Tarayıcı kurmadan kodla video üretmek ve yerel önizleme almak istiyorsan.
- ❌ **Kullanma:** Sahnelerin tarayıcı API'lerine bağlıysa veya açık yeniden dağıtım izni gerekiyorsa.
