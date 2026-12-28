# Watershed — Python ve GLSL ile üretilmiş 40 saniyelik doğa filmi

**Repo:** https://github.com/Leonxlnx/watershed · **Dil:** Python · **Lisans:** Belirtilmemiş

## Ne işe yarar?
Sekiz planda karlı bir nehirden gün batımındaki adalara uçuyorsunuz. ModernGL, her kareyi üç boyutlu sahnede hareket eden kameradan hesaplıyor. Film 4K ve 60 fps olarak yayımlanmış.

## Kullanım alanları
- Su yüzeyindeki ışığı farklı kamera açılarında incelemek.
- Kesme noktalarını müzikle eşleştirmeyi öğrenmek.

## Avantajlar
- Kamera rotası, ritim çizelgesi ve gölgelendiriciler ayrı dosyalarda.
- Tamamlanan bölümler önbellekten yeniden kullanılabiliyor.

## Dezavantajlar
- Tam çıktı saatler ve onlarca GB çalışma alanı gerektiriyor.
- Kod lisansı belirtilmemiş. Müzik ayrı Mixkit koşullarına tabi.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **311** · Fork: **41** · Açık issue/PR: **1** · Son commit: [2026-12-12](https://github.com/Leonxlnx/watershed/commit/f1afc12a1aacd85200a0aad4ea0c6aa70ed668bb) · Son sürüm: [v1.0.0](https://github.com/Leonxlnx/watershed/releases/tag/v1.0.0) (2026-12-12) · Son push: 2026-12-12 · Arşiv: hayır · [GitHub](https://github.com/Leonxlnx/watershed)
- Değerlendirme (2026-12-28): Film ve üretim dosyaları birlikte yayımlanmış. Yeniden kullanım öncesi izinleri netleştirin.

## Best practices
- **Senaryo:** Önizleme → **Nasıl kullanılır:** Önce stills ile birkaç kareyi, sonra pilot ile kurguyu kontrol edin.
- **Senaryo:** Kamera değişikliği → **Nasıl kullanılır:** shots.py düzenlemelerini tam çıktıya taşımak için --live ve yeni bir önbellek klasörü kullanın.

## Alternatifler
- **Blender** — görsel kamera düzenleme için.
- **Shadertoy** — tek bir su efektini tarayıcıda denemek için.

## Karar özeti
- ✅ **Kullan:** Koddan bitmiş filme giden süreci incelemek istiyorsanız.
- ❌ **Kullanma:** Hazır ve lisansı açık bir ticari sahne paketi arıyorsanız.
